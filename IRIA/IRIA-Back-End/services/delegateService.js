const RegistrationCategory = require("../models/registrationCategory");
const PaperAbstract = require("../models/paperAbstractModel");
const SpeakerPaperAbstract = require("../models/speakerPaperAbstract");
const Poster = require("../models/posterModel");
const User = require("../models/userModel");
const { Category } = require("../models/categoryModel");

const getNonSpeakerSchedulesService = async () => {
  const flagFilter = {
    $or: [
      { isTemporarilySelectedTop25: true },
      { isTemporarilySelectedTop6: true },
      { isTop25: true },
      { isTop6: true },
    ],
  };

  const abstractUserIds = await PaperAbstract.distinct("userId", flagFilter);
  const posterUserIds = await Poster.distinct("userId", flagFilter);

  const userIdSet = new Set([
    ...abstractUserIds.map((id) => id.toString()),
    ...posterUserIds.map((id) => id.toString()),
  ]);

  if (userIdSet.size === 0) return [];

  const allFlaggedUserIds = Array.from(userIdSet);

  const nonSpeakerCategories = await RegistrationCategory.find({
    regiCategoryName: { $ne: "SPEAKER" },
  });

  const nonSpeakerCategoryIds = nonSpeakerCategories.map((cat) =>
    cat._id.toString()
  );

  const users = await User.find({
    _id: { $in: allFlaggedUserIds },
    registrationCategory: { $in: nonSpeakerCategoryIds },
  })
    .select("firstName middleName lastName profilePic email phoneNumber facebookLink linkedinLink instagramLink userId country category ")
    .lean();

  if (users.length === 0) return [];

  const validUserIds = users.map((u) => u._id.toString());

  const abstracts = await PaperAbstract.find({
    userId: { $in: validUserIds },
    ...flagFilter,
  })
    .select("userId hallNo startTime title day category")
    .lean();
  const paperCategoryIds = [
    ...new Set(abstracts.map((a) => a.category?.toString()).filter(Boolean)),
  ];

  const paperCategories = await Category.find({
    _id: { $in: paperCategoryIds },
  })
    .select("catName")
    .lean();

  const paperCategoryMap = {};
  paperCategories.forEach((cat) => {
    paperCategoryMap[cat._id.toString()] = cat.catName;
  });

  const posters = await Poster.find({
    userId: { $in: validUserIds },
    ...flagFilter,
  })
    .select("userId hallNo startTime title category")
    .lean();

  const posterCategoryIds = [
    ...new Set(posters.map((p) => p.category?.toString()).filter(Boolean)),
  ];

  const posterCategories = await Category.find({
    _id: { $in: posterCategoryIds },
  })
    .select("catName")
    .lean();

  const categoryMap = {};
  posterCategories.forEach((cat) => {
    categoryMap[cat._id.toString()] = cat.catName;
  });

  const userResults = {};
  users.forEach((u) => {
    const fullName = [u.firstName, u.middleName, u.lastName]
      .filter(Boolean)
      .join(" ");
    userResults[u._id.toString()] = {
      userId: u._id,
      userName: fullName,
      registrationId: u.userId,
      country: u.country,
      category: u.category,
      profilePic: u.profilePic || "",
      email: u.email,
      phoneNumber: u.phoneNumber,
      instagramLink: u.instagramLink || "",
      facebookLink: u.facebookLink || "",
      linkedinLink: u.linkedinLink || "",
      abstracts: [],
      posters: [],
    };
  });

  abstracts.forEach((a) => {
    const uid = a.userId.toString();
    if (userResults[uid]) {
      userResults[uid].abstracts.push({
        hallNo: a.hallNo || "",
        startTime: a.startTime || "",
        title: a.title || "",
        day: a.day || "",
        categoryName:  paperCategoryMap[a.category?.toString()] || "",
      });
    }
  });

  posters.forEach((p) => {
    const uid = p.userId.toString();
    if (userResults[uid]) {
      userResults[uid].posters.push({
        hallNo: p.hallNo || "",
        startTime: p.startTime || "",
        title: p.title || "",
        categoryName: categoryMap[p.category?.toString()] || "",
      });
    }
  });

  return Object.values(userResults);
};

const getSpeakerSchedulesService = async () => {
  const speakerCategories = await RegistrationCategory.find({
    regiCategoryName: "SPEAKER",
  });

  if (!speakerCategories || speakerCategories.length === 0) {
    return [];
  }

  const categoryIds = speakerCategories.map((cat) => cat._id);

  const users = await User.find({
    registrationCategory: { $in: categoryIds },
  })
    .select("firstName middleName lastName profilePic email phoneNumber facebookLink linkedinLink instagramLink userId country category")
    .lean();

  if (users.length === 0) {
    return [];
  }

  const userIds = users.map((u) => u._id.toString());

  const abstracts = await SpeakerPaperAbstract.find({
    userId: { $in: userIds },
  })
    .select("userId hallNo startTime title day")
    .lean();

  const userResults = {};
  users.forEach((u) => {
    const fullName = [u.firstName, u.middleName, u.lastName]
      .filter(Boolean)
      .join(" ");
    userResults[u._id.toString()] = {
      userId: u._id,
      userName: fullName,
      registrationId: u.userId,
      country: u.country,
      category: u.category,
      profilePic: u.profilePic || "",
      email: u.email,
      phoneNumber: u.phoneNumber || "",
      facebookLink: u.facebookLink || "",
      linkedinLink: u.linkedinLink || "",
      instagramLink: u.instagramLink || "",
      abstracts: [],
    };
  });

  abstracts.forEach((a) => {
    const uid = a.userId.toString();
    if (userResults[uid]) {
      userResults[uid].abstracts.push({
        hallNo: a.hallNo || "",
        startTime: a.startTime || "",
        title: a.title || "",
        day: a.day || "",
      });
    }
  });

  return Object.values(userResults);
};

const updateSelectionFlagsService = async () => {
  const updateFields = {
    isTemporarilySelectedTop25: false,
    isTemporarilySelectedTop6: false,
    isTop25: false,
    isTop6: false,
  };

  const abstractUpdateResult = await PaperAbstract.updateMany(
    {
      isTemporarilySelectedTop25: true,
      isTemporarilySelectedTop6: true,
      isTop25: true,
      isTop6: true,
    },
    { $set: updateFields }
  );

  const posterUpdateResult = await Poster.updateMany(
    {
      isTemporarilySelectedTop25: true,
      isTemporarilySelectedTop6: true,
      isTop25: true,
      isTop6: true,
    },
    { $set: updateFields }
  );

  return {
    paperAbstractsUpdated: abstractUpdateResult.modifiedCount,
    postersUpdated: posterUpdateResult.modifiedCount,
  };
};

module.exports = {
  getNonSpeakerSchedulesService,
  getSpeakerSchedulesService,
  updateSelectionFlagsService,
};
