const express = require("express");
const router = express.Router();
const PaperAbstract = require("../models/paperAbstractModel");
const SpeakerPaperAbstract = require("../models/speakerPaperAbstract");
const User = require("../models/userModel");
const { Category } = require("../models/categoryModel");
const apiInstance = require("../utils/email");
const SibApiV3Sdk = require("sib-api-v3-sdk");

router.post("/submit", async (req, res) => {
  try {
    const {
      userId,
      title,
      description,
      category,
      readyToPoster,
      readyToCompPaper,
    } = req.body;

    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ message: "User does not exist." });
    }

    const paperAbstract = new PaperAbstract({
      userId,
      title,
      description,
      category,
      readyToPoster,
      readyToCompPaper,
    });

    await paperAbstract.save();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Paper abstract is received";
    sendSmtpEmail.htmlContent = `
          <h3>Dear ${user.firstName} ${user.lastName},</h3>
          <p>Your paper abstract is received.</p>
          <p>It will be evaluated by scientific committee judges and will inform you.</p>

          <p>Title         : <strong>${title}</strong>.</p>
          <p>Description   : <strong>${description}</strong>. </p>
          <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

          scientific committee

          <p>Thank you ,</p> 
          <p>Team Iria 2026.</p>
          <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
        `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return res.status(201).json({
      message: "Paper abstract submitted successfully!",
      paperAbstract,
    });
  } catch (error) {
    console.error("Error submitting paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/get/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const userAbstracts = await PaperAbstract.find({ userId }).populate({
      path: "category",
      select: "catName",
    });

    if (userAbstracts.length === 0) {
      return res
        .status(404)
        .json({ message: "No abstracts found for this user." });
    }

    res.status(200).json(userAbstracts);
  } catch (error) {
    console.error("Error fetching paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/speaker/submit", async (req, res) => {
  try {
    const { userId, title, description, category } = req.body;

    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ message: "User does not exist." });
    }

    const speakerPaperAbstract = new SpeakerPaperAbstract({
      userId,
      title,
      description,
      category,
      status: "Presentation",
    });

    await speakerPaperAbstract.save();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Paper abstract is received";
    sendSmtpEmail.htmlContent = `
          <h3>Dear ${user.firstName} ${user.lastName},</h3>
          <p>Your paper abstract is received.</p>
          <p>It will be evaluated by scientific committee judges and will inform you.</p>

          <p>Title         : <strong>${title}</strong>.</p>
          <p>Description   : <strong>${description}</strong>. </p>
          <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

          scientific committee

          <p>Thank you ,</p> 
          <p>Team Iria 2026.</p>
          <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
        `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return res.status(201).json({
      message: "Paper abstract submitted successfully!",
      speakerPaperAbstract,
    });
  } catch (error) {
    console.error("Error submitting paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/speaker/get/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;

    const userAbstracts = await SpeakerPaperAbstract.find({ userId }).populate({
      path: "category",
      select: "catName",
    });

    if (userAbstracts.length === 0) {
      return res
        .status(404)
        .json({ message: "No abstracts found for this user." });
    }

    res.status(200).json(userAbstracts);
  } catch (error) {
    console.error("Error fetching paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/delete/:abstractId/:userId", async (req, res) => {
  const { abstractId, userId } = req.params;

  try {
    const abstract = await PaperAbstract.findById(abstractId);

    if (!abstract) {
      return res.status(404).json({ message: "Paper abstract not found." });
    }

    if (abstract.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this abstract." });
    }

    await PaperAbstract.findByIdAndDelete(abstractId);

    return res.status(200).json({ message: "Paper abstract deleted successfully." });
  } catch (error) {
    console.error("Error deleting paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/speaker/delete/:abstractId/:userId", async (req, res) => {
  const { abstractId, userId } = req.params;

  try {
    const abstract = await SpeakerPaperAbstract.findById(abstractId);

    if (!abstract) {
      return res.status(404).json({ message: "Speaker paper abstract not found." });
    }

    if (abstract.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this abstract." });
    }

    await SpeakerPaperAbstract.findByIdAndDelete(abstractId);

    return res.status(200).json({ message: "Speaker paper abstract deleted successfully." });
  } catch (error) {
    console.error("Error deleting speaker paper abstract:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
