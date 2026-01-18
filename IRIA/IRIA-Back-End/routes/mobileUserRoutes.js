const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const MobileUser = require("../models/mobileUserModal");
const User = require("../models/userModel")
const Scanner = require("../models/scannerProfileModel");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const apiInstance = require('../utils/email');
const { createUploadMiddleware, deleteFile } = require("../utils/imageUpload");
const upload = createUploadMiddleware('mobilePic');

router.post("/signup", async (req, res) => {
  try {
    const { name, email, phoneNumber, password } = req.body;

    const existingUser = await MobileUser.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new MobileUser({
      name,
      email,
      phoneNumber,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {

    if (err.code === 11000) {
      const duplicateField = Object.keys(err.keyPattern)[0];

      let friendlyMessage = `${duplicateField} already in use`;
      if (duplicateField === "phoneNumber") {
        friendlyMessage = "Phone number already in use";
      } else if (duplicateField === "email") {
        friendlyMessage = "Email already in use";
      }

      return res.status(400).json({ message: friendlyMessage });
    }

    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password, type } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    let userType = type || "mobileUser";
    let user;

    if (userType === "mobileUser") {
      user = await MobileUser.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Mobile user not found" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
          _id: user._id,
          email: user.email,
          phoneNumber: user.phoneNumber,
          profilePic: user.profilePic || null,
          name: user.name || null,
        }
      });

    } else if (userType === "user") {
      user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
          _id: user._id,
          email: user.email,
          phoneNumber: user.phoneNumber,
          profilePic: user.profilePic || null,
          name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        }
      });

    } else if (userType === "scanner") {
      user = await Scanner.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Scanner not found" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      return res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
          _id: user._id,
          email: user.email,
          name: user.name || null,
        }
      });

    } else {
      return res.status(400).json({ message: "Invalid user type" });
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await MobileUser.find();
    res.status(200).json({
      status: true,
      message: "Mobile users fetched successfully",
      data: users
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Failed to fetch mobile users",
      data: null
    });
  }
});

router.get("/me/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await MobileUser.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await MobileUser.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User with this email does not exist" });
    }

    const tempPassword = crypto.randomBytes(4).toString("hex").toUpperCase();
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    user.password = hashedPassword;
    await user.save();

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Temporary Password for Mobile User";
    sendSmtpEmail.htmlContent = `
      <h3>Hello ${user.name},</h3>
      <p>You requested to reset your password. Use the password below to log in:</p>
      <h2>${tempPassword}</h2>
      <p>We recommend changing it after you log in.</p>
      <p>Best regards,<br>IRIA 2026 Team</p>
    `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

    return res
      .status(200)
      .json({ message: "Temporary password sent to your email" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: error.message });
  }
});

router.patch("/update-me", upload.single('profilePic'), async (req, res) => {
  try {
    const { email, name, phoneNumber, gender, country } = req.body;

    const user = await MobileUser.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) user.name = name;
    if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;
    if (gender !== undefined) user.gender = gender;
    if (country !== undefined) user.country = country;

    if (req.file) {
      if (user.profilePic) {
        deleteFile(user.profilePic);
      }

      user.profilePic = `uploads/mobilePic/${req.file.filename}`;
    }

    await user.save();

    const updatedUser = await MobileUser.findOne({ email }).select("-password");

    res.status(200).json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});

module.exports = router;
