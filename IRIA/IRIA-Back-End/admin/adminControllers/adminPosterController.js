const Poster = require("../../models/posterModel");
const { GroupName } = require("../../models/judgeModel");
const User = require("../../models/userModel");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const apiInstance = require("../../utils/email");
const { Category, SubCategory } = require("../../models/categoryModel");

exports.getAllPosters = async (req, res) => {
  try {
    const getPosters = await Poster.find()
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: getPosters.length,
      data: getPosters,
    });
  } catch (error) {
    console.error("Error fetching Posters:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.assignGroups = async (req, res) => {
  try {
    const { posterId } = req.params;
    const { groupId } = req.body;

    const group = await GroupName.findById(groupId).populate("judges");
    if (!group) {
      throw new Error("Group not found");
    }

    const assignedPosterCount = await Poster.countDocuments({
      group: groupId,
    });

    const poster = await Poster.findById(posterId);
    if (!poster) {
      return res.status(400).json({ message: "Poster Not found" });
    }

    if (group.judges.length === 0) {
      throw new Error("No judges available in the group");
    }

    poster.group = groupId;

    const judgeIds = group.judges.map((judge) => judge._id);
    poster.judges = judgeIds;

    await poster.save();

    return res.status(200).json({
      message: "Judges assigned successfully.",
      poster,
    });
  } catch (error) {
    console.error("Error assigning judges:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempSelectForTopSix = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTemporarilySelectedTop6: true },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "Poster temporarily selected for top 6",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error temporarily selecting Poster for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempSelectForTopTwentyFive = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTemporarilySelectedTop25: true },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "Poster temporarily selected for top 25",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error temporarily selecting Poster for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempUnSelectForTopSix = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTemporarilySelectedTop6: false },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "Poster temporarily unselected from top 6",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error temporarily unselecting Poster for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempUnSelectForTopTwentyFive = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTemporarilySelectedTop25: false },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "Poster temporarily unselected from top 25",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error temporarily unselecting Poster for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTempSelectForTopSixList = async (req, res) => {
  try {
    const selectedPosters = await Poster.find({
      isTemporarilySelectedTop6: true,
    })
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      message: "List of Posters temporarily selected for top 6",
      data: selectedPosters,
    });
  } catch (error) {
    console.error(
      "Error getting list of Posters temporarily selected for top 6:",
      error
    );
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTempSelectForTopTwentyFive = async (req, res) => {
  try {
    const selectedPosters = await Poster.find({
      isTemporarilySelectedTop25: true,
    })
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      message: "List of Posters temporarily selected for top 25",
      data: selectedPosters,
    });
  } catch (error) {
    console.error(
      "Error getting list of Posters temporarily selected for top 25:",
      error
    );
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.selectForTopSix = async (req, res) => {
  try {
    const { posterId } = req.body;

    const top6Count = await Poster.countDocuments({ isTop6: true });
    if (top6Count >= 6) {
      return res
        .status(400)
        .json({ error: "Top 6 list is full. Cannot select more abstracts." });
    }

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTop6: true },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "poster selected for top 6",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error selecting poster for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.selectForTopTwentyFive = async (req, res) => {
  try {
    const { posterId } = req.body;

    const top25Count = await Poster.countDocuments({ isTop25: true });
    if (top25Count >= 25) {
      return res
        .status(400)
        .json({ error: "Top 25 list is full. Cannot select more posters." });
    }

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTop25: true },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    const user = await User.findById(updatedPoster.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const categoryExists = await Category.findById(updatedPoster.category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const subCategoryExists = await SubCategory.findById(
      updatedPoster.subCategory
    );
    if (!subCategoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Selected for free accommodation";
    sendSmtpEmail.htmlContent = `
          <h3>Dear ${user.firstName} ${user.lastName},</h3>
          <p>It is our pleasure to inform you that your abstract has been selected for free accommodation during 78 IRIA annual conference in Hyderabad Jan 2026.</p>
    
          <p>Title         : <strong>${updatedPoster.title}</strong>.</p>
          <p>Description   : <strong>${updatedPoster.description}</strong>.</p>
          <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>
          <p>Category      : <strong>${subCategoryExists.subCatName}</strong>.</p>

          Poster committee

          <p>Thank you ,</p> 
          <p>Team Iria 2026.</p>
          <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
        `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);

    res.status(200).json({
      message: "Poster selected for top 25",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error selecting poster for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.unSelectFormTopSix = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTop6: false },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    res.status(200).json({
      message: "Poster removed from top 6",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error removing Poster from top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.unSelectFormTopTwentyFive = async (req, res) => {
  try {
    const { posterId } = req.body;

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { isTop25: false },
      { new: true }
    );

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    const user = await User.findById(updatedPoster.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const categoryExists = await Category.findById(updatedPoster.category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const subCategoryExists = await SubCategory.findById(
      updatedPoster.subCategory
    );
    if (!subCategoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "contact@iria2026.com" };
    sendSmtpEmail.to = [{ email: user.email }];
    sendSmtpEmail.subject = "Not Selected for free accommodation";
    sendSmtpEmail.htmlContent = `
          <h3>Dear ${user.firstName} ${user.lastName},</h3>
          <p>We regret to inform you that your abstract is not accepted for free accommodation during 78 IRIA annual conference in Hyderabad Jan 2026.</p>
    
          <p>Title         : <strong>${updatedPoster.title}</strong>.</p>
          <p>Description   : <strong>${updatedPoster.description}</strong>.</p>
          <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>
          <p>Category      : <strong>${subCategoryExists.subCatName}</strong>.</p>

          Poster committee

          <p>Thank you ,</p> 
          <p>Team Iria 2026.</p>
          <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>      
        `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);

    res.status(200).json({
      message: "Poster removed from top 25",
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error removing Poster from top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTopTopSixList = async (req, res) => {
  try {
    const topSixPosters = await Poster.find({ isTop6: true })
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: topSixPosters.length,
      data: topSixPosters,
    });
  } catch (error) {
    console.error("Error fetching Top 6 Posters:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTopTopTwentyFiveList = async (req, res) => {
  try {
    const topTwentyFivePosters = await Poster.find({ isTop25: true })
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: topTwentyFivePosters.length,
      data: topTwentyFivePosters,
    });
  } catch (error) {
    console.error("Error fetching Top 25 Posters:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updateStatus = async (req, res) => {
  const { posterId, newStatus } = req.body;

  if (!["Poster", "Rejected"].includes(newStatus)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  try {
    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      { status: newStatus },
      { new: true }
    )
      .populate({
        path: "category",
        select: "catName",
      })
      .populate({
        path: "userId",
        select:
          "firstName lastName email foodCategory phoneNumber institute category",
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
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    if (!updatedPoster) {
      return res.status(404).json({ error: "Poster not found" });
    }

    const user = await User.findById(updatedPoster.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const categoryExists = await Category.findById(updatedPoster.category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    const subCategoryExists = await SubCategory.findById(
      updatedPoster.subCategory
    );
    if (!subCategoryExists) {
      return res.status(400).json({ message: "Category does not exist." });
    }

    if (newStatus === "Poster") {
      const sendSmtpEmaill = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmaill.sender = { email: "contact@iria2026.com" };
      sendSmtpEmaill.to = [{ email: user.email }];
      sendSmtpEmaill.subject = "Confirmation of Abstract Acceptance ";
      sendSmtpEmaill.htmlContent = `
           <h3>Dear ${user.firstName} ${user.lastName},</h3>
           <p>It is our pleasure to inform you that your abstract has been accepted for poster during 78 IRIA annual conference in Hyderabad Jan 2026</p>
   
           <p>Title          : <strong>${updatedPoster.title}</strong>.</p>
           <p>Description    : <strong>${updatedPoster.description}</strong>.</p>
           <p>Sub speciality : <strong>${categoryExists.catName}</strong>.</p>
           <p>Category       : <strong>${subCategoryExists.subCatName}</strong>.</p> 
           <p>Note: Submit your presentation on the <a href="https://www.iria2026.com" target="_blank">www.iria2026.com</a> website before 20 December 2025.</p>

           Poster committee

           <p>Thank you ,</p> 
           <p>Team Iria 2026.</p>
           <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>`;
      await apiInstance.sendTransacEmail(sendSmtpEmaill);
    }

    if (newStatus === "Rejected") {
      const sendSmtpEmailll = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmailll.sender = { email: "contact@iria2026.com" };
      sendSmtpEmailll.to = [{ email: user.email }];
      sendSmtpEmailll.subject = "Poster abstract Rejected";
      sendSmtpEmailll.htmlContent = `
            <h3>Dear ${user.firstName} ${user.lastName},</h3>
            <p>We regret to inform you that your abstract is not accepted for presentation during 78 IRIA annual conference in Hyderabad January 2026.</p>
    
            <p>Title          : <strong>${updatedPoster.title}</strong>.</p>
            <p>Description    : <strong>${updatedPoster.description}</strong>.</p>
            <p>Sub speciality : <strong>${categoryExists.catName}</strong>.</p>
            <p>Category       : <strong>${subCategoryExists.subCatName}</strong>.</p> 

            Poster committee

            <p>Thank you ,</p> 
            <p>Team Iria 2026.</p>
            <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
          `;
      await apiInstance.sendTransacEmail(sendSmtpEmailll);
    }

    res.status(200).json({
      message: `Status updated to ${newStatus}`,
      data: updatedPoster,
    });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updatePoster = async (req, res) => {
  try {
    const { posterId } = req.params;
    const updatedData = req.body;
    const allowedFields = [
      "title",
      "description",
      "category",
      "subCategory",
      "subCategoryAccepted",
      "subCategoryType",
      "prizeselected",
      "status",
      "assignStatus",
      "group",
      "judges",
      "marks",
      "isTop6",
      "isTop25",
      "hallNo",
      "posterStatusType",
      "screen_board_Number",
    ];

    const filteredUpdate = Object.keys(updatedData)
      .filter((key) => allowedFields.includes(key))
      .reduce((obj, key) => {
        obj[key] = updatedData[key];
        return obj;
      }, {});

    const updatedPoster = await Poster.findByIdAndUpdate(
      posterId,
      filteredUpdate,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedPoster) {
      return res.status(404).json({ message: "Poster not found" });
    }

    res.status(200).json(updatedPoster);
  } catch (error) {
    console.error("Error updating poster:", error);
    res.status(500).json({ message: "Server error" });
  }
};
