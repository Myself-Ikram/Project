const User = require("../../models/userModel");
const RegistrationCategory = require("../../models/registrationCategory");
const path = require('path');
const { deleteFile } = require('../../utils/imageUpload');

const baseImagePath = 'uploads/userProfilePic/';

exports.toggleUserPaymentStatus = async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.paymentStatus = user.paymentStatus === "paid" ? "pending" : "paid";

    await user.save();

    return res.status(200).json({
      message: `Payment status updated to ${user.paymentStatus} for user`,
      user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.toggleAdditionalPersonPaymentStatus = async (req, res) => {
  try {
    const userId = req.params.userId;
    const personId = req.params.personId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const person = user.additionalPeople.id(personId);

    if (!person) {
      return res.status(404).json({ message: "Additional person not found" });
    }

    person.paymentStatus = person.paymentStatus === "paid" ? "pending" : "paid";
    await user.save();

    return res.status(200).json({
      message: `Payment status updated to ${person.paymentStatus} for the additional person`,
      user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

exports.editUserDetails = async (req, res) => {
  const userId = req.params.id;
  const updateData = req.body;
  const file = req.file;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (file) {
      const storedPath = user.profilePic;
      if (storedPath) {
        deleteFile(storedPath);
      }
      updateData.profilePic = `${baseImagePath}${file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    });

    res.status(200).json({
      message: "User details updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const allUsers = await User.find({ role: { $ne: "admin" } })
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
      .populate("paymentHistory")
      .lean();

    res.status(200).json({
      total: allUsers.length,
      data: {
        allUsers,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching users" });
  }
};

exports.deleteOneUser = async (req, res) => {
  const { userId } = req.query;
  try {
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User profile deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getAllAdditionalPeople = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } })
      .select("firstName lastName phoneNumber additionalPeople")
      .select("additionalPeople")
      .populate(
        "additionalPeople.registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .populate(
        "registrationCategory",
        "regiCategoryName regiCategoryType price"
      )
      .lean();

    // Method 1
    const additionalPeopleList = users.flatMap((user) => {
      return user.additionalPeople.map((person) => {
        const fullName = user.middleName
          ? `${user.firstName} ${user.middleName} ${user.lastName}`
          : `${user.firstName} ${user.lastName}`;

        return {
          ...person,
          mainPersonName: fullName,
          mainPersonPhoneNumber: user.phoneNumber,
          mainPersonRegistrationCategory:
            user.registrationCategory.regiCategoryName,
        };
      });
    });

    // const additionalPeopleList = users.flatMap((user) => user.additionalPeople);

    // Method 2
    // const additionalPeopleList = users.reduce((acc, user) => {
    //   return acc.concat(user.additionalPeople);
    // }, []);

    // Method 3
    // const additionalPeopleList = [];
    // for (const user of users) {
    //   additionalPeopleList.push(...user.additionalPeople);
    // }

    // Method 4
    // const additionalPeople = [];
    // for (const user of users) {
    //   for (const person of user.additionalPeople) {
    //     additionalPeople.push(person);
    //   }
    // }

    res.status(200).json({
      total: additionalPeopleList.length,
      data: additionalPeopleList,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching additional people" });
  }
};

exports.getAllSpeakersList = async (req, res) => {
  try {
    const speakerCategories = await RegistrationCategory.find({
      regiCategoryName: "SPEAKER",
    });

    if (!speakerCategories || speakerCategories.length === 0) {
      return res.status(400).json({
        message: "There is no SPEAKER in the Registration Category",
      });
    }

    const speakerCategoryIds = speakerCategories.map((cat) => cat._id);

    const speakers = await User.find({
      registrationCategory: { $in: speakerCategoryIds },
    })
      .populate("registrationCategory")
      .lean();

    return res.status(200).json({
      data: {
        speakers,
      },
    });
  } catch (error) {
    console.error("Error fetching speakers list:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
