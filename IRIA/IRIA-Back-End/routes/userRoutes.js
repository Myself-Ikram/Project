const express = require("express");
const { jwtDecode } = require("jwt-decode");
const User = require("../models/userModel");
const Payment = require("../models/paymentModel");
const RegistrationCategory = require("../models/registrationCategory");
const Counter = require("../models/counterModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const crypto = require("crypto");
const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const moment = require("moment");
const { v4: uuidv4 } = require("uuid");
const sha256 = require("sha256");
const { body, validationResult } = require("express-validator");
const apiInstance = require("../utils/email");
const SibApiV3Sdk = require("sib-api-v3-sdk");

const dotenv = require("dotenv");

dotenv.config({ path: "../config.env" });

const router = express.Router();

async function generateUserId(registrationCategoryId) {
  try {
    const categoryDetails = await RegistrationCategory.findById(
      registrationCategoryId
    );
    if (!categoryDetails) throw new Error("Invalid registration category");

    const categoryPrefix = categoryDetails.regiCategoryName
      .replace(/\s+/g, "")
      .substring(0, 4)
      .toUpperCase();

    const lastUser = await User.aggregate([
      {
        $match: {
          userId: { $regex: /^\D{4}\d{6}$/ },
        },
      },
      {
        $project: {
          userId: 1,
          numericPart: { $toInt: { $substr: ["$userId", 4, 6] } },
        },
      },
      { $sort: { numericPart: -1 } },
      { $limit: 1 },
    ]);

    let lastUserNumber = lastUser.length > 0 ? lastUser[0].numericPart : 0;
    console.log("Last User Number:", lastUserNumber);

    let counter = await Counter.findOne({ category: "global" });

    let newSequence;
    if (!counter) {
      newSequence = lastUserNumber + 1;
      counter = await Counter.create({ category: "global", seq: newSequence });
      console.log("Counter not found, created new counter:", counter);
    } else if (counter.seq < lastUserNumber) {
      newSequence = lastUserNumber + 1;
      await Counter.updateOne(
        { category: "global" },
        { $set: { seq: newSequence } }
      );
      console.log("Counter updated to match last user number:", newSequence);
    } else {
      const updatedCounter = await Counter.findOneAndUpdate(
        { category: "global" },
        { $inc: { seq: 1 } },
        { new: true }
      );

      if (!updatedCounter) {
        throw new Error("Counter update failed.");
      }

      newSequence = updatedCounter.seq;
      console.log("Counter incremented to:", newSequence);
    }

    const userId = `${categoryPrefix}${String(newSequence).padStart(6, "0")}`;
    console.log("Generated User ID:", userId);

    return userId;
  } catch (error) {
    console.error("Error generating userId:", error);
    return null;
  }
}

async function generateAdditionalUserId(
  mainUserId,
  additionalIndex,
  personCategoryId
) {
  const categoryDetails = await RegistrationCategory.findById(personCategoryId);
  if (!categoryDetails)
    throw new Error("Invalid registration category for additional person");

  const categoryPrefix = categoryDetails.regiCategoryName
    .replace(/\s+/g, "")
    .substring(0, 4)
    .toUpperCase();

  const letter = String.fromCharCode(65 + additionalIndex);

  return `${categoryPrefix}${mainUserId.slice(-6)}${letter}`;
}

router.post("/signup", async (req, res) => {
  try {
    const {
      salutation,
      category,
      firstName,
      middleName,
      lastName,
      gender,
      designation,
      institute,
      address,
      country,
      state,
      city,
      pincode,
      foodCategory,
      passportNo,
      email,
      phoneNumber,
      registrationCategory,
      password,
      additionalPeople,
    } = req.body;

    const existingUserByEmail = await User.findOne({ email });
    if (existingUserByEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const existingUserByPhone = await User.findOne({ phoneNumber });
    if (existingUserByPhone) {
      return res.status(400).json({ message: "Phone number already exists" });
    }

    const foundCategory = await RegistrationCategory.findOne({
      regiCategoryType: category,
      regiCategoryName: registrationCategory,
    });
    if (!foundCategory) {
      return res.status(400).json({ message: "Invalid registration category" });
    }

    const userId = await generateUserId(foundCategory._id);

    let updatedAdditionalPeople = [];
    if (additionalPeople && additionalPeople.length > 0) {
      updatedAdditionalPeople = await Promise.all(
        additionalPeople.map(async (person, index) => {
          const foundPersonCategory = await RegistrationCategory.findOne({
            regiCategoryType: category,
            regiCategoryName: person.registrationCategory,
          });
          if (foundPersonCategory) {
            person.registrationCategory = foundPersonCategory._id;
            person.userId = await generateAdditionalUserId(
              userId,
              index,
              foundPersonCategory._id
            );
          } else {
            person.registrationCategory = null;
          }
          return person;
        })
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      salutation,
      category,
      firstName,
      middleName,
      lastName,
      gender,
      designation,
      institute,
      address,
      country,
      state,
      city,
      pincode,
      foodCategory,
      passportNo,
      email,
      phoneNumber,
      registrationCategory: foundCategory._id,
      password: hashedPassword,
      userId,
      additionalPeople: updatedAdditionalPeople,
    });

    await newUser.save();
    await newUser.populate("registrationCategory");

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        _id: newUser._id,
        userId: newUser.userId,
        salutation: newUser.salutation,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
        phoneNumber: newUser.phoneNumber,
        regiCategoryName: newUser.registrationCategory?.regiCategoryName,
        additionalPeople: newUser.additionalPeople,
      },
    });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        message: `${duplicateField} already exists`,
      });
    }
    return res
      .status(500)
      .json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, phoneNumber, password } = req.body;

    if (!email && !phoneNumber) {
      return res
        .status(400)
        .json({ message: "Email or phone number is required" });
    }

    let user;
    if (email) {
      user = await User.findOne({ email }).populate("registrationCategory");
    } else if (phoneNumber) {
      user = await User.findOne({ phoneNumber }).populate(
        "registrationCategory"
      );
    }

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        salutation: user.salutation,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        regiCategoryName: user.registrationCategory?.regiCategoryName,
        additionalPeople: user.additionalPeople,
        paymentStatus: user.paymentStatus,
        paymentHistory: user.paymentHistory,
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: error.message });
  }
});

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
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
      .json({ message: error.message });
  }
});

router.post("/verify-code", async (req, res) => {
  try {
    const { email, verificationCode, newPassword } = req.body;

    const user = await User.findOne({ email });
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
      .json({ message: error.message });
  }
});

router.get("/me/:id", async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }
  try {
    const user = await User.findById(id)
      .select("-password")
      .populate(
        "registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .populate(
        "additionalPeople.registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .populate("bookings")
      .populate("paymentHistory");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      user: {
        _id: user._id,
        salutation: user.salutation,
        category: user.category,
        profilePic: user.profilePic,
        firstName: user.firstName,
        middleName: user.middleName,
        lastName: user.lastName,
        instagramLink: user.instagramLink,
        facebookLink: user.facebookLink,
        linkedinLink: user.linkedinLink,
        gender: user.gender,
        designation: user.designation,
        institute: user.institute,
        address: user.address,
        country: user.country,
        state: user.state,
        city: user.city,
        pincode: user.pincode,
        foodCategory: user.foodCategory,
        passportNo: user.passportNo,
        email: user.email,
        phoneNumber: user.phoneNumber,
        registrationCategory: user.registrationCategory,
        additionalPeople: user.additionalPeople,
        bookings: user.bookings,
        paymentStatus: user.paymentStatus,
        paymentDetails: user.paymentDetails,
        transactionDetails: user.transactionDetails,
        paymentHistory: user.paymentHistory,
        userId: user.userId,
        documents: user.documents,
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
});

router.put("/me/update-additional-people", async (req, res) => {
  const { id, additionalPeople } = req.body;

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userCategory = user.category;

    if (additionalPeople && additionalPeople.length > 0) {
      const existingAdditionalPeople = user.additionalPeople || [];
      const existingCount = existingAdditionalPeople.length;

      const updatedAdditionalPeople = await Promise.all(
        additionalPeople.map(async (person, index) => {
          const foundPersonCategory = await RegistrationCategory.findOne({
            regiCategoryType: userCategory,
            regiCategoryName: person.registrationCategory,
          });

          if (foundPersonCategory) {
            person.registrationCategory = foundPersonCategory._id;

            const letter = String.fromCharCode(65 + existingCount + index);

            const baseNumber = user.userId.match(/\d{6}$/)?.[0] || "000001";
            const categoryPrefix = foundPersonCategory.regiCategoryName
              .replace(/\s+/g, "")
              .substring(0, 4)
              .toUpperCase();

            person.userId = `${categoryPrefix}${baseNumber}${letter}`;
          } else {
            person.registrationCategory = null;
          }
          return person;
        })
      );

      user.additionalPeople.push(...updatedAdditionalPeople);

      await user.save();

      return res.status(200).json({
        message: "Additional people added successfully",
        user: {
          _id: user._id,
          userId: user.userId,
          additionalPeople: user.additionalPeople,
        },
      });
    } else {
      return res.status(400).json({ message: "No additional people provided" });
    }
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
});

router.delete("/delete-additional-people", async (req, res) => {
  const { id, userIdToDelete } = req.body;

  if (!id) {
    return res.status(400).json({ message: "User ID is required" });
  }

  if (!userIdToDelete) {
    return res.status(400).json({ message: "User ID to delete is required" });
  }

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const personIndex = user.additionalPeople.findIndex(
      (person) => person.userId === userIdToDelete
    );

    if (personIndex === -1) {
      return res
        .status(404)
        .json({ message: "Person not found in additional people" });
    }

    user.additionalPeople.splice(personIndex, 1);

    await user.save();

    return res.status(200).json({
      message: "Additional person deleted successfully",
      user: {
        _id: user._id,
        userId: user.userId,
        additionalPeople: user.additionalPeople,
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
});

const launchPuppeteer = async () => {
  return puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
};

const generatePaymentReceipt = async (user, amount) => {
  try {
    const browser = await launchPuppeteer();
    const page = await browser.newPage();

    const receiptHtmlFile = path.join(
      __dirname,
      "../utils",
      "payment_receipt.html"
    );

    let htmlContent = fs.readFileSync(receiptHtmlFile, "utf-8");

    const baseAmount = amount / (1.18 * 1.025);
    const gst = baseAmount * 0.18;
    const gatewayCharges = (baseAmount + gst) * 0.025;

    // let currency = user.category === "Indian_Delegate" ? "INR" : "USD";
    let currency = "INR";

    htmlContent = htmlContent.replace(
      "{{date}}",
      moment().format("DD/MM/YYYY")
    );
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{receiptNo}}", user.userId);
    htmlContent = htmlContent.replace("{{amount}}", baseAmount.toFixed(2));
    htmlContent = htmlContent.replace("{{gst}}", gst.toFixed(2));
    htmlContent = htmlContent.replace(
      "{{gatewayCharges}}",
      gatewayCharges.toFixed(2)
    );
    htmlContent = htmlContent.replace("{{totalAmount}}", amount.toFixed(2));
    htmlContent = htmlContent.replace("{{currency}}", currency);
    htmlContent = htmlContent.replace("{{currency}}", currency);

    await page.setContent(htmlContent);

    const fileName = `receipt_${user._id}.pdf`;
    const filePath = `./receipts/${fileName}`;

    if (!fs.existsSync("./receipts")) {
      fs.mkdirSync("./receipts", { recursive: true });
    }

    await page.pdf({ path: filePath, format: "A4" });

    await browser.close();

    return filePath;
  } catch (error) {
    console.error("Error generating payment receipt PDF:", error);
    throw error;
  }
};

const generateDelegateInvitation = async (user) => {
  try {
    const browser = await launchPuppeteer();

    const page = await browser.newPage();

    const invitationHtmlFile = path.join(
      __dirname,
      "../utils",
      "delegation.html"
    );
    let htmlContent = fs.readFileSync(invitationHtmlFile, "utf-8");

    htmlContent = htmlContent.replace(
      "{{date}}",
      moment().format("DD/MM/YYYY")
    );
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{address}}", user.address);
    htmlContent = htmlContent.replace(
      "{{designation}}",
      user.registrationCategory.regiCategoryName
    );
    htmlContent = htmlContent.replace(
      "{{conferenceDate}}",
      "29th January to 1st February, 2026"
    );
    htmlContent = htmlContent.replace("{{location}}", "Hyderabad, India");

    await page.setContent(htmlContent);

    const fileName = `Delegate_Invitation_${user._id}.pdf`;
    const filePath = `./receipts/${fileName}`;

    if (!fs.existsSync("./receipts")) {
      fs.mkdirSync("./receipts", { recursive: true });
    }

    await page.pdf({ path: filePath, format: "A4" });

    await browser.close();

    return filePath;
  } catch (error) {
    console.error("Error generating delegate invitation PDF:", error);
    throw error;
  }
};

const generateConfirmationLetter = async (user) => {
  try {
    const browser = await launchPuppeteer();

    const page = await browser.newPage();

    const confirmationHtmlFile = path.join(
      __dirname,
      "../utils",
      "confirmation.html"
    );
    let htmlContent = fs.readFileSync(confirmationHtmlFile, "utf-8");

    htmlContent = htmlContent.replace(
      "{{date}}",
      moment().format("DD/MM/YYYY")
    );
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{institute}}", user.institute);
    htmlContent = htmlContent.replace("{{userId}}", user.userId);

    await page.setContent(htmlContent);

    const fileName = `Confirmation_Letter_${user._id}.pdf`;
    const filePath = `./receipts/${fileName}`;

    if (!fs.existsSync("./receipts")) {
      fs.mkdirSync("./receipts", { recursive: true });
    }

    await page.pdf({ path: filePath, format: "A4" });

    await browser.close();

    return filePath;
  } catch (error) {
    console.error("Error generating confirmation letter PDF:", error);
    throw error;
  }
};

const generateTaxInvoice = async (user, amount) => {
  try {
    const browser = await launchPuppeteer();

    const page = await browser.newPage();

    const taxInvoiceHtmlFile = path.join(
      __dirname,
      "../utils",
      "taxinvoice.html"
    );
    let htmlContent = fs.readFileSync(taxInvoiceHtmlFile, "utf-8");

    const baseAmount = amount / (1.18 * 1.025);
    const gst = baseAmount * 0.18;
    const gatewayCharges = (baseAmount + gst) * 0.025;

    // let currency = user.category === "Indian_Delegate" ? "INR" : "USD";
    let currency = "INR";

    htmlContent = htmlContent.replace("{{invoiceNo}}", user.userId);
    htmlContent = htmlContent.replace(
      "{{date}}",
      moment().format("DD/MM/YYYY")
    );
    htmlContent = htmlContent.replace("{{salutation}}", user.salutation);
    htmlContent = htmlContent.replace("{{firstName}}", user.firstName);
    htmlContent = htmlContent.replace("{{lastName}}", user.lastName);
    htmlContent = htmlContent.replace("{{address}}", user.address);
    htmlContent = htmlContent.replace("{{amount}}", baseAmount.toFixed(2));
    htmlContent = htmlContent.replace("{{gst}}", gst.toFixed(2));
    htmlContent = htmlContent.replace(
      "{{gatewayCharges}}",
      gatewayCharges.toFixed(2)
    );
    htmlContent = htmlContent.replace("{{totalAmount}}", amount.toFixed(2));
    htmlContent = htmlContent.replace("{{currency}}", currency);
    htmlContent = htmlContent.replace("{{currency}}", currency);

    await page.setContent(htmlContent);

    const fileName = `Tax_Invoice_${user._id}.pdf`;
    const filePath = `./receipts/${fileName}`;

    if (!fs.existsSync("./receipts")) {
      fs.mkdirSync("./receipts", { recursive: true });
    }

    await page.pdf({ path: filePath, format: "A4" });

    await browser.close();

    return filePath;
  } catch (error) {
    console.error("Error generating tax invoice PDF:", error);
    throw error;
  }
};

const sendPaymentDocuments = async (user, amount) => {
  try {
    const receiptPath = await generatePaymentReceipt(user, amount);
    const invitationPath = await generateDelegateInvitation(user);
    const confirmationPath = await generateConfirmationLetter(user);
    const invoicePath = await generateTaxInvoice(user, amount);

    const files = [
      { path: receiptPath, name: `Payment_Receipt_${user._id}.pdf` },
      { path: invitationPath, name: `Delegate_Invitation_${user._id}.pdf` },
      { path: confirmationPath, name: `Confirmation_Letter_${user._id}.pdf` },
      { path: invoicePath, name: `Tax_Invoice_${user._id}.pdf` },
    ];

    const attachments = [];
    const filePaths = {
      paymentReceipt: receiptPath,
      delegation: invitationPath,
      confirmation: confirmationPath,
      taxInvoice: invoicePath,
    };

    for (let key in filePaths) {
      if (user.documents[key]) {
        if (!Array.isArray(user.documents[key])) {
          user.documents[key] = [user.documents[key]];
        }
        user.documents[key].push(filePaths[key]);
      } else {
        user.documents[key] = [filePaths[key]];
      }
    }

    await user.save();

    for (const file of files) {
      const fileData = await fs.promises.readFile(file.path, "base64");
      attachments.push({ content: fileData, name: file.name });
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "IRIA 2026 Registration Documents";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>Thank you for registering for IRIA 2026. Please find attached the following documents:</p>
      <ul>
        <li>Payment Receipt</li>
        <li>Delegate Invitation Letter</li>
        <li>Confirmation Letter</li>
        <li>Tax Invoice</li>
      </ul>
      <p>If you have any questions, feel free to contact our support team.</p>
      <p>Best Regards, <br> IRIA 2026 Team</p>
    `;
    sendSmtpEmail.attachment = attachments;
    await apiInstance.sendTransacEmail(sendSmtpEmail);
  } catch (error) {
    console.error("Error sending registration documents:", error);
    if (error.response) {
      console.error(error.response.body);
    }
  }
};

router.get("/doc-email", async (req, res) => {
  const { userId } = req.query;
  try {
    const user = await User.findById(userId)
      .populate(
        "registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .populate(
        "additionalPeople.registrationCategory",
        "regiCategoryName regiCategoryType price"
      );

    if (!user) {
      console.error("User not found.");
      return res.status(404).send("User not found.");
    }

    let subTotal = user.registrationCategory.price;

    user.additionalPeople.forEach((person) => {
      if (person.registrationCategory) {
        subTotal += person.registrationCategory.price;
      }
    });

    const gst = (subTotal * 18) / 100;

    const gatewayCharges = ((subTotal + gst) * 2.5) / 100;

    const finalTotal = subTotal + gst + gatewayCharges;

    const testAmount = finalTotal;

    await sendPaymentDocuments(user, testAmount);

    return res
      .status(200)
      .json({ mas: "email sent successfully!", user, testAmount });
  } catch (error) {
    console.error("Error sending test email:", error);
    return res.status(500).send("Error sending test email.");
  }
});

const createJWSToken = (header, payload) => {
  const secretKey = process.env.SECRET_KEY;
  if (!secretKey) {
    throw new Error("SECRET_KEY is missing");
  }

  const base64url = (input) => Buffer.from(input, "utf8").toString("base64url");

  const base64Header = base64url(JSON.stringify(header));
  const base64Payload = base64url(JSON.stringify(payload));

  const data = `${base64Header}.${base64Payload}`;

  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(data)
    .digest("base64url");

  return `${base64Header}.${base64Payload}.${signature}`;
};

const getFormattedDate = () => {
  const date = new Date();
  const offset = 330;
  const istDate = new Date(date.getTime() + offset * 60000);

  const dateString = istDate.toISOString().split("T")[0];
  const timeString = istDate.toISOString().split("T")[1].split(".")[0];

  return `${dateString}T${timeString}+05:30`;
};

router.post("/create-payment", async (req, res) => {
  let { amount, userId } = req.body;

  amount = Number(amount);
  if (isNaN(amount)) {
    return res.status(400).json({ success: false, message: "Invalid amount" });
  }

  try {
    const clientId = process.env.CLIENT_ID;
    const mercId = process.env.MERCHANT_ID;

    const header = {
      alg: "HS256",
      clientid: clientId,
    };

    let ip =
      req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;

    if (ip === "::1") ip = "127.0.0.1";

    const orderId = `${userId}_${Date.now()}`;

    const payload = {
      mercid: mercId,
      orderid: orderId,
      amount: amount.toFixed(2),
      order_date: getFormattedDate(),
      currency: "356",
      ru: "https://api.vatsapp.in/api/iria/user/res-data",
      additional_info: {
        additional_info1: "NA",
        additional_info2: "NA",
        additional_info3: "NA",
        additional_info4: "NA",
        additional_info5: "NA",
        additional_info6: "NA",
        additional_info7: "NA",
      },
      itemcode: "DIRECT",
      device: {
        init_channel: "internet",
        ip: ip,
        user_agent:
          "Mozilla/5.0(WindowsNT10.0;WOW64;rv:51.0)Gecko/20100101Firefox/51.0",
        accept_header: "text/html",
        browser_tz: "-330",
        browser_color_depth: "32",
        browser_java_enabled: "false",
        browser_screen_height: "768",
        browser_screen_width: "1024",
        browser_language: "en-US",
        browser_javascript_enabled: "true",
      },
    };

    const user = await User.findOne({ _id: userId });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    user.orderId = orderId;
    await user.save();

    const secretKey = process.env.SECRET_KEY;
    const checksum = crypto
      .createHmac("sha256", secretKey)
      .update(`${userId}|success|${amount}`)
      .digest("hex");

    const jwsToken = createJWSToken(header, payload);

    const headers = {
      "Content-Type": "application/jose",
      Accept: "application/jose",
      "BD-Traceid": uuidv4(),
      "BD-Timestamp": Math.floor(Date.now() / 1000).toString(),
    };

    const response = await axios.post(process.env.BILLDESK_UAT_URL, jwsToken, {
      headers,
    });

    res.status(200).json({
      success: true,
      data: response.data,
      checksum: checksum,
    });
  } catch (error) {
    if (error.response) {
      console.error("🔴 Error Response from BillDesk:", error.response.data);
      console.error("🔴 Status Code:", error.response.status);
    }

    res.status(error.response?.status || 500).json({
      success: false,
      message: error.response?.data?.message || "Server error",
      details: error.response?.data || null,
    });
  }
});

router.post("/res-data", async (req, res) => {
  const { transaction_response } = req.body;

  try {
    const response = jwtDecode(transaction_response);
    const user = await User.findOne({ orderId: response.orderid });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const isSuccess = response.transaction_error_type === "success";

    if (isSuccess) {
      user.paymentStatus = "paid";
    }

    user.transactionDetails = response;
    await user.save();

    const clientId = process.env.CLIENT_ID;
    const header = {
      alg: "HS256",
      clientid: clientId,
    };

    const payload = {
      mercid: response.mercid,
      orderid: response.orderid,
    };

    const jwsToken = createJWSToken(header, payload);

    const headers = {
      "Content-Type": "application/jose",
      Accept: "application/jose",
      "BD-Traceid": uuidv4(),
      "BD-Timestamp": Math.floor(Date.now() / 1000).toString(),
    };

    const apiResponse = await axios.post(
      "https://uat1.billdesk.com/u2/payments/ve1_2/transactions/get",
      jwsToken,
      {
        headers,
      }
    );
    const apiResponseData = jwtDecode(apiResponse.data);

    user.paymentDetails = apiResponseData;
    await user.save();

    const success = isSuccess ? "true" : "false";
    return res.redirect(
      `https://user.vatsapp.in/user/status?success=${success}`
    );
  } catch (error) {
    console.log(error);
    return res.redirect(`https://user.vatsapp.in/user/status?success=false`);
  }
});

const mercid = process.env.AIR_MERCHANT_ID;
const username = process.env.AIR_USERNAME;
const password = process.env.AIR_PASSWORD;
const secret = process.env.AIR_API_KEY;

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

router.post(
  "/sendtoairpay",
  [
    body("buyerEmail").isEmail().withMessage("Invalid email address"),
    body("buyerPhone").notEmpty().withMessage("Phone Number is Required"),
    body("amount")
      .notEmpty()
      .withMessage("Amount is required")
      .isNumeric()
      .toFloat(),
    body("buyerFirstName").notEmpty().withMessage("First name is required"),
    body("buyerLastName").notEmpty().withMessage("Last name is required"),
    body("orderid").notEmpty().withMessage("Order ID is required"),
    body("currency").notEmpty().withMessage("Currency is required"),
    body("isocurrency").notEmpty().withMessage("ISO Currency is required"),
    body("userId").notEmpty().withMessage("User ID is required"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    console.log("Request Body for /sendtoairpay:", req.body);

    const now = new Date();
    const {
      buyerEmail,
      buyerFirstName,
      buyerLastName,
      orderid,
      amount,
      currency,
      isocurrency,
      userId,
    } = req.body;
    if (amount <= 0) {
      return res
        .status(400)
        .json({ error: "Amount must be greater than zero" });
    }
    const buyerAddress = req.body.buyerAddress || "";
    const buyerPhone = req.body.buyerPhone || "";
    const buyerCity = req.body.buyerCity || "";
    const buyerState = req.body.buyerState || "";
    const buyerCountry = req.body.buyerCountry || "";
    const buyerPinCode = req.body.buyerPinCode || "";

    const udata = `${username}:|:${password}`;
    const privatekey = sha256(`${secret}@${udata}`).toString();
    const keySha256 = sha256(`${username}~:~${password}`).toString();

    const alldata = `${buyerEmail}${buyerFirstName}${buyerLastName}${buyerAddress}${buyerCity}${buyerState}${buyerCountry}${amount}${orderid}`;

    const formattedDate = formatDate(now);
    const aldata = `${alldata}${formattedDate}`;
    const checksum = sha256(`${keySha256}@${aldata}`).toString();

    const responseData = {
      mercid: mercid,
      buyerEmail,
      buyerPhone,
      buyerFirstName,
      buyerLastName,
      buyerAddress,
      buyerCity,
      buyerState,
      buyerCountry,
      buyerPinCode,
      orderid,
      amount,
      privatekey,
      checksum,
      currency,
      isocurrency,
    };

    console.log("Sending data to Airpay:", responseData);

    const paymentData = new Payment({
      orderId: orderid,
      firstName: buyerFirstName,
      lastName: buyerLastName,
      email: buyerEmail,
      phoneNumber: buyerPhone,
      userId,
      amount,
      status: "PENDING",
      date: now,
    });

    try {
      await paymentData.save();

      res.json(responseData);
    } catch (error) {
      console.error("Error saving payment data:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

router.post("/paymenthistory", async (req, res) => {
  const payload = Object.keys(req.body).reduce((acc, key) => {
    acc[key.toUpperCase()] = req.body[key];
    return acc;
  }, {});

  console.log("Received Payload for /paymenthistory:", payload);

  const {
    TRANSACTIONID,
    TRANSACTIONPAYMENTSTATUS,
    AMOUNT,
    CURRENCYCODE,
    CUSTOMEREMAIL,
    BANKNAME,
    TRANSACTIONSTATUS,
    MESSAGE,
    CUSTOMERPHONE,
    CHMOD,
  } = payload;

  if (!TRANSACTIONID || !TRANSACTIONPAYMENTSTATUS) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const payment = await Payment.findOne({ orderId: TRANSACTIONID });
    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }

    let newPaymentStatus = payment.status;
    let isSuccess = false;

    if (TRANSACTIONPAYMENTSTATUS === "SUCCESS") {
      newPaymentStatus = "PAID";
      isSuccess = true;
    } else if (TRANSACTIONPAYMENTSTATUS === "FAIL") {
      newPaymentStatus = "NOT PAID";
    } else {
      newPaymentStatus = "PENDING";
    }

    payment.status = newPaymentStatus;
    payment.transactionId = TRANSACTIONID;
    payment.amount = AMOUNT;
    payment.bankName = BANKNAME;
    payment.transactionStatus = TRANSACTIONSTATUS;
    payment.message = MESSAGE;
    payment.currency = CURRENCYCODE;
    payment.customerEmail = CUSTOMEREMAIL;
    payment.customerPhone = CUSTOMERPHONE;
    payment.trasactionType = CHMOD;
    await payment.save();

    const user = await User.findById(payment.userId)
      .populate(
        "registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .populate(
        "additionalPeople.registrationCategory",
        "regiCategoryName regiCategoryType price"
      );

    if (!user) {
      console.error("User not found with ID:", payment.userId);
      return res.status(404).json({ error: "User not found" });
    }

    if (!user.paymentHistory) {
      user.paymentHistory = [];
    }

    if (payment && payment._id) {
      user.paymentHistory.push(payment._id);
    } else {
      console.error("Payment ID is missing");
    }

    if (TRANSACTIONPAYMENTSTATUS === "SUCCESS") {
      user.paymentStatus = "paid";
      user.additionalPeople.forEach((person) => {
        person.paymentStatus = "paid";
      });
      const amount = parseFloat(AMOUNT) || 0;
      await sendPaymentDocuments(user, amount);
    }

    await user.save();

    const success = isSuccess ? "true" : "false";

    return res.redirect(
      `https://user.iria2026.com/user/status?success=${success}`
    );
  } catch (error) {
    console.error("Error handling payment history:", error);
    return res.redirect(`https://user.iria2026.com/user/status?success=false`);
  }
});

module.exports = router;
