const express = require("express");
const router = express.Router();
const SibApiV3Sdk = require("sib-api-v3-sdk");

const Poster = require("../models/posterModel");
const User = require("../models/userModel");
const { Category, SubCategory } = require("../models/categoryModel");
const apiInstance = require("../utils/email");

router.post("/submit-poster", async (req, res) => {
  const {
    userId,
    title,
    description,
    category,
    subCategory,
    subCategoryType,
    subCategoryAccepted,
    oralPresentation,
    printedPosterDisplay,
  } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ message: "User does not exist." });
    }
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }
    const subCategoryExists = await SubCategory.findById(subCategory);
    if (!subCategoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const newPoster = new Poster({
      userId,
      title,
      description,
      category,
      subCategory,
      subCategoryType,
      subCategoryAccepted,
      oralPresentation,
      printedPosterDisplay,
    });
    await newPoster.save();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Poster abstract is received";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>Your poster abstract is received.</p>
      <p>It will be evaluated by scientific committee judges and will inform you.</p>
    
      <p>Title         : <strong>${title}</strong>.</p>
      <p>Description   : <strong>${description}</strong>. </p>
      <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>
      <p>Category      : <strong>${subCategoryExists.subCatName}</strong>.</p>
      
      scientific committee
      
      <p>Thank you ,</p> 
      <p>Team Iria 2026.</p>
      <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>`;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return res
      .status(201)
      .json({ message: "Poster submitted successfully", poster: newPoster });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error submitting poster", error: error.message });
  }
});

router.get("/submitted-posters/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const posters = await Poster.find({ userId })
      .populate("category")
      .populate("subCategory")
      .populate("group")
      .populate("judges")
      .sort({ createdAt: -1 });

    if (posters.length === 0) {
      return res
        .status(404)
        .json({ message: "No posters found for this user." });
    }

    return res.status(200).json({ posters });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Error fetching submitted posters",
      error: error.message,
    });
  }
});

router.delete("/delete-poster/:posterId/:userId", async (req, res) => {
  const { posterId, userId } = req.params;

  try {
    const poster = await Poster.findById(posterId);

    if (!poster) {
      return res.status(404).json({ message: "Poster not found." });
    }

    if (poster.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this poster." });
    }

    await Poster.findByIdAndDelete(posterId);

    return res.status(200).json({ message: "Poster deleted successfully." });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error deleting poster", error: error.message });
  }
});

module.exports = router;
