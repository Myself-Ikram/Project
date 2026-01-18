const { Judge } = require("../../models/judgeModel");
const PaperAbstract = require("../../models/paperAbstractModel");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const dotenv = require("dotenv");
dotenv.config({ path: "../config.env" });

const apiKey = process.env.API_KEY_EMAIL;
SibApiV3Sdk.ApiClient.instance.authentications["api-key"].apiKey = apiKey;
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

exports.createJudge = async (req, res) => {
  try {
    const { email, name, password, phoneNumber, memShipId, hospitalName } =
      req.body;

    const existingJudge = await Judge.findOne({ email });

    if (existingJudge) {
      return res
        .status(400)
        .json({ message: "Judge with this email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const judgeData = {
      email,
      name,
      password: hashedPassword,
      phoneNumber,
      memShipId,
      hospitalName,
    };

    const judge = new Judge(judgeData);
    await judge.save();

    return res.status(201).json({
      message: "Judge created successfully",
      judge,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.judgeLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const judge = await Judge.findOne({ email });

    if (!judge) {
      return res.status(400).json({ message: "Judge not found." });
    }

    const isMatch = await bcrypt.compare(password, judge.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    return res.status(201).json({
      message: "success",
      judge,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await Judge.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User with this email does not exist" });
    }

    const verificationCode = crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase();

    user.verificationCode = verificationCode;
    user.verificationCodeExpires = Date.now() + 3600000;
    await user.save();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Password Reset Verification Code";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>We received a request to reset your password. Use the verification code below to reset your password:</p>
      <h2>${verificationCode}</h2>
      <p>The code will expire in 1 hour.</p>
      <p>If you did not request a password reset, please ignore this message.</p>
      <p>Best Regards, <br> IRIA 2026 Team</p>
    `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return res
      .status(200)
      .json({ message: "Verification code sent to your email" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.verifyCode = async (req, res) => {
  try {
    const { email, verificationCode, newPassword } = req.body;

    const user = await Judge.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User with this email does not exist" });
    }

    if (
      user.verificationCode !== verificationCode ||
      Date.now() > user.verificationCodeExpires
    ) {
      return res
        .status(400)
        .json({ message: "Invalid or expired verification code" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save();

    return res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.getAllJudges = async (req, res) => {
  try {
    const judges = await Judge.find();
    return res.status(200).json({
      message: "Judges fetched successfully",
      judges,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.updateJudge = async (req, res) => {
  try {
    const { judgeId } = req.params;
    const { email, name, phoneNumber, memShipId, hospitalName } = req.body;

    const judge = await Judge.findById(judgeId);

    if (!judge) {
      return res.status(404).json({ message: "Judge not found." });
    }

    judge.email = email || judge.email;
    judge.name = name || judge.name;
    judge.phoneNumber = phoneNumber || judge.phoneNumber;
    judge.memShipId = memShipId || judge.memShipId;
    judge.hospitalName = hospitalName || judge.hospitalName;

    await judge.save();

    return res.status(200).json({
      message: "Judge updated successfully",
      judge,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.deleteJudge = async (req, res) => {
  try {
    const { judgeId } = req.params;

    const judge = await Judge.findByIdAndDelete(judgeId);

    if (!judge) {
      return res.status(404).json({ message: "Judge not found." });
    }

    return res.status(200).json({
      message: "Judge deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.getJudgeAbstract = async (req, res) => {
  try {
    const { judgeId } = req.params;

    const assignedAbstracts = await PaperAbstract.find({ judges: judgeId })
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "subCategory",
        select: "subCatName",
        populate: {
          path: "subCatUnder",
          select: "catName",
        },
      })
      .populate({
        path: "judges",
        select: "name email",
      });

    if (assignedAbstracts.length === 0) {
      return res
        .status(404)
        .json({ message: "No abstracts assigned to this judge." });
    }

    res.status(200).json({
      message: "Assigned abstracts retrieved successfully.",
      abstracts: assignedAbstracts,
    });
  } catch (error) {
    console.error("Error fetching assigned abstracts:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.submitMarks = async (req, res) => {
  try {
    const { abstractId } = req.params;
    const { judgeId, score } = req.body;

    if (score < 0 || score > 50) {
      return res
        .status(400)
        .json({ message: "Score must be between 0 and 50." });
    }

    const paperAbstract = await PaperAbstract.findById(abstractId);
    if (!paperAbstract) {
      return res.status(404).json({ message: "Paper abstract not found." });
    }

    if (!paperAbstract.judges.includes(judgeId)) {
      return res
        .status(403)
        .json({ message: "You are not assigned to this abstract." });
    }

    const existingMark = paperAbstract.marks.find(
      (mark) => mark.judgeId.toString() === judgeId.toString()
    );
    if (existingMark) {
      return res.status(400).json({
        message: "Judge has already submitted marks for this abstract.",
      });
    }

    paperAbstract.marks.push({ judgeId, score });

    const totalMarks = paperAbstract.marks.reduce(
      (sum, mark) => sum + mark.score,
      0
    );
    if (totalMarks > 100) {
      return res
        .status(400)
        .json({ message: "Total marks exceed the allowed limit of 100." });
    }

    await paperAbstract.save();

    return res.status(200).json({
      message: "Marks submitted successfully.",
      paperAbstract,
    });
  } catch (error) {
    console.error("Error submitting marks:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
