const User = require("../../models/userModel");
const bcrypt = require("bcrypt");

exports.createAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin) {
      console.log("Admin already exists!");
      return res.status(400).json({ message: "Admin already exists!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new User({
      firstName: name,
      email,
      password: hashedPassword,
      role: "admin",
      phoneNumber: undefined,
    });

    await newAdmin.save();

    return res.status(201).json({
      message: "Admin created successfully",
      newAdmin,
    });
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    return res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.editAdmin = async (req, res) => {
  try {
    const { email, name } = req.body;
    const { adminId } = req.params;

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const existingAdmin = await User.findOne({ email });

    if (existingAdmin && existingAdmin._id.toString() !== adminId.toString()) {
      return res.status(400).json({ message: "Email already exists." });
    }

    const updatedAdmin = await User.findByIdAndUpdate(
      adminId,
      { email, name },
      { new: true }
    );

    if (!updatedAdmin) {
      return res.status(400).json({ message: "Admin not found." });
    }

    return res.status(200).json({
      message: "Admin email updated successfully",
      updatedAdmin,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

exports.getAllAdmins = async (req, res) => {
  try {
    const allAdmins = await User.find({ role: "admin" })
      .select("-password")
      .lean();

    const admins = allAdmins.map(({ firstName, name, ...rest }) => ({
      ...rest,
      name: firstName || name || "",
    }));

    res.status(200).json({
      total: admins.length,
      data: {
        allAdmins: admins,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching admins" });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const adminId = req.query.adminId;

    const admin = await User.findByIdAndDelete(adminId);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(201).json({
      message: "deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
