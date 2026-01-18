const User = require("../../models/userModel");
const PaperAbstract = require("../../models/paperAbstractModel");
const { Judge, GroupName } = require("../../models/judgeModel");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const apiInstance = require("../../utils/email");
const { Category } = require("../../models/categoryModel");

exports.getAllAbstracts = async (req, res) => {
  try {
    const getAbstracts = await PaperAbstract.find()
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: getAbstracts.length,
      data: getAbstracts,
    });
  } catch (error) {
    console.error("Error fetching Abstracts:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updateStatus = async (req, res) => {
  const { abstractId, newStatus } = req.body;

  if (!["Presentation", "Poster", "Rejected"].includes(newStatus)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  try {
    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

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

    if (newStatus === "Presentation") {
      const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmail.sender = { email: "contact@iria2026.com" };
      sendSmtpEmail.to = [{ email: user.email }];
      sendSmtpEmail.subject = "Paper abstract Accepted for Presentation";
      sendSmtpEmail.htmlContent = `
        <h3>Dear ${user.firstName} ${user.lastName},</h3>
        <p>It is our pleasure to inform you that your abstract has been accepted for oral presentation (6min) during 78 IRIA annual conference in Hyderabad Jan 2026.</p>

        <p>Title         : <strong>"${updatedAbstract.title}"</strong>.</p>
        <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
        <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

        scientific committee
        
        <p>Thank you ,</p> 
        <p>Team Iria 2026.</p>
        <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
      `;
      await apiInstance.sendTransacEmail(sendSmtpEmail);
    }

    if (newStatus === "Poster") {
      const sendSmtpEmaill = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmaill.sender = { email: "contact@iria2026.com" };
      sendSmtpEmaill.to = [{ email: user.email }];
      sendSmtpEmaill.subject =
        "Paper abstract Converted to Poster Presentation";
      sendSmtpEmaill.htmlContent = `
        <h3>Dear ${user.firstName} ${user.lastName},</h3>
        <p>It is our pleasure to inform you that your abstract has been converted to poster presentation during 78 IRIA annual conference in Hyderabad Jan 2026. Please follow the poster guidelines.</p>

        <p>Title         : <strong>"${updatedAbstract.title}"</strong>.</p>
        <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
        <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>
        <p>Note: Submit your presentation on the <a href="https://www.iria2026.com" target="_blank">www.iria2026.com</a> website before 20 December 2025.</p>

        scientific committee

        <p>Thank you ,</p> 
        <p>Team Iria 2026.</p>
        <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
      `;
      await apiInstance.sendTransacEmail(sendSmtpEmaill);
    }

    if (newStatus === "Rejected") {
      const sendSmtpEmailll = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmailll.sender = { email: "contact@iria2026.com" };
      sendSmtpEmailll.to = [{ email: user.email }];
      sendSmtpEmailll.subject = "Paper abstract Rejected";
      sendSmtpEmailll.htmlContent = `
        <h3>Dear ${user.firstName} ${user.lastName},</h3>
        <p>We regret to inform you that your abstract is not accepted for presentation during 78 IRIA annual conference in Hyderabad January 2026.</p>

        <p>Title         : <strong>"${updatedAbstract.title}"</strong>.</p>
        <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
        <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

        scientific committee

        <p>Thank you ,</p> 
        <p>Team Iria 2026.</p>
        <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>
      `;
      await apiInstance.sendTransacEmail(sendSmtpEmailll);
    }

    res.status(200).json({
      message: `Status updated to ${newStatus}`,
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getAllPresentations = async (req, res) => {
  try {
    const presentations = await PaperAbstract.find({ status: "Presentation" })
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group")
      .lean();

    res.status(200).json({
      total: presentations.length,
      data: presentations,
    });
  } catch (error) {
    console.error("Error fetching presentations:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getAllPosters = async (req, res) => {
  try {
    const posters = await PaperAbstract.find({ status: "Poster" })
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group")
      .lean();

    res.status(200).json({
      total: posters.length,
      data: posters,
    });
  } catch (error) {
    console.error("Error fetching posters:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.assignJudges = async (req, res) => {
  try {
    const { abstractId } = req.params;
    const { judgeIds } = req.body;

    if (judgeIds.length < 1 || judgeIds.length > 2) {
      return res
        .status(400)
        .json({ message: "The abstract can be assigned to 1 or 2 judges." });
    }

    const paperAbstract = await PaperAbstract.findById(abstractId);
    if (!paperAbstract) {
      return res.status(400).json({ message: "Paper Abstract Not found" });
    }

    const judges = await Judge.find({ _id: { $in: judgeIds } });
    if (judges.length !== judgeIds.length) {
      return res.status(400).json({ message: "One or more judges not found." });
    }

    for (const judgeId of judgeIds) {
      const assignedAbstractsCount = await PaperAbstract.countDocuments({
        judges: judgeId,
      });

    }

    paperAbstract.judges = judgeIds;
    paperAbstract.marks = [];
    await paperAbstract.save();

    return res.status(200).json({
      message: "Judges assigned successfully.",
      paperAbstract,
    });
  } catch (error) {
    console.error("Error assigning judges:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.assignGroups = async (req, res) => {
  try {
    const { abstractId } = req.params;
    const { groupId } = req.body;

    const group = await GroupName.findById(groupId).populate("judges");
    if (!group) {
      throw new Error("Group not found");
    }

    const assignedAbstractsCount = await PaperAbstract.countDocuments({
      group: groupId,
    });

    const paperAbstract = await PaperAbstract.findById(abstractId);
    if (!paperAbstract) {
      return res.status(400).json({ message: "Paper Abstract Not found" });
    }

    if (group.judges.length === 0) {
      throw new Error("No judges available in the group");
    }

    paperAbstract.group = groupId;
    paperAbstract.assignStatus = "Assigned";

    const judgeIds = group.judges.map((judge) => judge._id);
    paperAbstract.judges = judgeIds;

    await paperAbstract.save();

    return res.status(200).json({
      message: "Judges assigned successfully.",
      paperAbstract,
    });
  } catch (error) {
    console.error("Error assigning judges:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempSelectForTopSix = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTemporarilySelectedTop6: true },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    res.status(200).json({
      message: "Abstract temporarily selected for top 6",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error temporarily selecting abstract for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempSelectForTopTwentyFive = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTemporarilySelectedTop25: true },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    res.status(200).json({
      message: "Abstract temporarily selected for top 25",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error temporarily selecting abstract for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempUnSelectForTopSix = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTemporarilySelectedTop6: false },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    res.status(200).json({
      message: "Abstract temporarily unselected from top 6",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error temporarily unselecting abstract for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.tempUnSelectForTopTwentyFive = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTemporarilySelectedTop25: false },
      { new: true }
    );

    if (!updatedAbstract) {
      return res.status(404).json({ error: "Abstract not found" });
    }

    res.status(200).json({
      message: "Abstract temporarily unselected from top 25",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error temporarily unselecting abstract for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTempSelectForTopSixList = async (req, res) => {
  try {
    const selectedAbstracts = await PaperAbstract.find({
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      message: "List of abstracts temporarily selected for top 6",
      data: selectedAbstracts,
    });
  } catch (error) {
    console.error(
      "Error getting list of abstracts temporarily selected for top 6:",
      error
    );
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTempSelectForTopTwentyFive = async (req, res) => {
  try {
    const selectedAbstracts = await PaperAbstract.find({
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      message: "List of abstracts temporarily selected for top 25",
      data: selectedAbstracts,
    });
  } catch (error) {
    console.error(
      "Error getting list of abstracts temporarily selected for top 25:",
      error
    );
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.selectForTopSix = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const top6Count = await PaperAbstract.countDocuments({ isTop6: true });
    if (top6Count >= 6) {
      return res
        .status(400)
        .json({ error: "Top 6 list is full. Cannot select more abstracts." });
    }

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTop6: true },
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
    sendSmtpEmail.subject = "Paper abstract Accepted for Presentation";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>It is our pleasure to inform you that your abstract has been accepted for competitive paper (presentation 8min, discussion 2min) during 78 IRIA annual conference in Hyderabad, January 2026.</p>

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
    console.error("Error selecting abstract for top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.selectForTopTwentyFive = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const top25Count = await PaperAbstract.countDocuments({ isTop25: true });
    if (top25Count >= 25) {
      return res
        .status(400)
        .json({ error: "Top 25 list is full. Cannot select more abstracts." });
    }

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTop25: true },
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
    sendSmtpEmail.subject = "Paper abstract Accepted for Presentation";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>It is our pleasure to inform you that your abstract has been selected for free accommodation during 78 IRIA annual conference in Hyderabad Jan 2026.</p>

      <p>Title         : <strong>${updatedAbstract.title}</strong>.</p>
      <p>Description   : <strong>${updatedAbstract.description}</strong>.</p>
      <p>Sub speciality: <strong>${categoryExists.catName}</strong>.</p>

      scientific committee

      <p>Thank you ,</p> 
      <p>Team Iria 2026.</p>
      <p>For any queries, please visit <a href="http://www.iria2026.com">www.iria2026.com</a>.</p>

      <p>Note: Free shared accommodation for 3 nights 4 days during 78 IRIA Annual conference from 29 January to 1st February 2026 Accommodation committee will contact you and inform your place of stay. Please contact us, if any information is needed. </p>
    `;
    await apiInstance.sendTransacEmail(sendSmtpEmail);

    res.status(200).json({
      message: "Abstract selected for top 25",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error selecting abstract for top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.unSelectFormTopSix = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTop6: false },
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
    sendSmtpEmail.subject = "Paper abstract Not Selected for competitive paper";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>We regret to inform you that your abstract is not accepted for competitive paper (presentation 8min, discussion 2min) during 78 IRIA annual conference in Hyderabad, January 2026.</p>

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
      message: "Abstract removed from top 6",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error removing abstract from top 6:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.unSelectFormTopTwentyFive = async (req, res) => {
  try {
    const { abstractId } = req.body;

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
      abstractId,
      { isTop25: false },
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
    sendSmtpEmail.subject = "Paper abstract Accepted for Presentation";
    sendSmtpEmail.htmlContent = `
      <h3>Dear ${user.firstName} ${user.lastName},</h3>
      <p>We regret to inform you that your abstract is not accepted for free accommodation during 78 IRIA annual conference in Hyderabad Jan 2026.</p>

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
      message: "Abstract removed from top 25",
      data: updatedAbstract,
    });
  } catch (error) {
    console.error("Error removing abstract from top 25:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTopTopSixList = async (req, res) => {
  try {
    const topSixAbstracts = await PaperAbstract.find({ isTop6: true })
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: topSixAbstracts.length,
      data: topSixAbstracts,
    });
  } catch (error) {
    console.error("Error fetching Top 6 abstracts:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.getTopTopTwentyFiveList = async (req, res) => {
  try {
    const topTwentyFiveAbstracts = await PaperAbstract.find({ isTop25: true })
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
        path: "judges",
        select: "name email",
      })
      .populate({
        path: "marks.judgeId",
        select: "name email",
      })
      .populate("group");

    res.status(200).json({
      total: topTwentyFiveAbstracts.length,
      data: topTwentyFiveAbstracts,
    });
  } catch (error) {
    console.error("Error fetching Top 25 abstracts:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.updateAbstract = async (req, res) => {
  try {
    const { abstractId } = req.params;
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
      "startTime",
      "hallNo",
      "day",
    ];

    const filteredUpdate = Object.keys(updatedData)
      .filter((key) => allowedFields.includes(key))
      .reduce((obj, key) => {
        obj[key] = updatedData[key];
        return obj;
      }, {});

    const updatedAbstract = await PaperAbstract.findByIdAndUpdate(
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
