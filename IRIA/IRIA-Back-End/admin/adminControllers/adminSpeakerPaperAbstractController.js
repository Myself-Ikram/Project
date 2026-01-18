const User = require("../../models/userModel");
const SpeakerPaperAbstract = require("../../models/speakerPaperAbstract");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const apiInstance = require("../../utils/email");
const { Category } = require("../../models/categoryModel");

exports.getAllAbstracts = async (req, res) => {
  try {
    const getAbstracts = await SpeakerPaperAbstract.find()
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
      });

    res.status(200).json({
      total: getAbstracts.length,
      data: getAbstracts,
    });
  } catch (error) {
    console.error("Error fetching Abstracts:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.selectedAbstract = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await SpeakerPaperAbstract.findByIdAndUpdate(
      abstractId,
      { selected: true },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    const user = await User.findById(updatedAbstract.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const categoryExists = await Category.findById(updatedAbstract.category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Paper abstract Selected";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>Congratulations! It is our pleasure to inform you that your abstract has been accepted for presentation at the 78th IRIA Annual Conference, to be held in Hyderabad in January 2026.</p>

      <p>Title         : <strong>${updatedAbstract.title}</strong>.</p>
      <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
      <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

      scientific committee

      <p>Thank you ,</p> 
      <p>Team Iria 2026.</p>
      <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
    `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);

    res.status(200).json({
      message: "Abstract selected for top 6",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error Abstract changed to Not accepted:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.unSelectAbstract = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await SpeakerPaperAbstract.findByIdAndUpdate(
      abstractId,
      { selected: false },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    const user = await User.findById(updatedAbstract.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const categoryExists = await Category.findById(updatedAbstract.category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Paper abstract Not Selected";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>We regret to inform you that your abstract is not for presentation at the 78th IRIA Annual Conference, to be held in Hyderabad in January 2026.</p>

      <p>Title         : <strong>${updatedAbstract.title}</strong>.</p>
      <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
      <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

      scientific committee

      <p>Thank you ,</p> 
      <p>Team Iria 2026.</p>
      <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
    `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);

    res.status(200).json({
      message: "Abstract changed to Not accepted successfully",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error Abstract changed to Not accepted:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updateAbstract = async (req, res) => {
  try {
    const { abstractId } = req.params;
    const updatedData = req.body;
    const allowedFields = ["startTime", "endTime", "hallNo", "day"];

    const filteredUpdate = Object.keys(updatedData)
      .filter((key) => allowedFields.includes(key))
      .reduce((obj, key) => {
        obj[key] = updatedData[key];
        return obj;
      }, {});

    const updatedAbstract = await SpeakerPaperAbstract.findByIdAndUpdate(
      abstractId,
      filteredUpdate,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!abstractId) {
      return res.status(404).json({ message: "Abstract not found" });
    }

    res.status(200).json(updatedAbstract);
  } catch (error) {
    console.error("Error updating poster:", error);
    res.status(500).json({ message: "Server error" });
  }
};
