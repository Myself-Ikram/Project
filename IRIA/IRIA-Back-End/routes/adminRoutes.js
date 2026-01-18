const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const Payment = require("../models/paymentModel");

const adminController = require("../admin/adminControllers/adminController");
const adminWorkshopController = require("../admin/adminControllers/adminWorkshopController");
const adminUserRegiCategoryController = require("../admin/adminControllers/adminUserRegiCategoryController");
const adminDocNumberController = require("../admin/adminControllers/adminDocNumberController");
const adminUserController = require("../admin/adminControllers/adminUserController");
const adminCategoryController = require("../admin/adminControllers/adminCategoryController");
const adminPaperAbstractController = require("../admin/adminControllers/adminPaperAbstractController");
const adminJudgeController = require("../admin/adminControllers/adminJudgeController");
const adminPosterController = require("../admin/adminControllers/adminPosterController");
const adminSpeakerAbstarctController = require("../admin/adminControllers/adminSpeakerPaperAbstractController");
const adminEventInfoController = require("../admin/adminControllers/adminEventInfoController");

const { createUploadMiddleware } = require('../utils/imageUpload');
const uploadUserPic = createUploadMiddleware('userProfilePic');

//Admin Logins
router.post("/create-admin", adminController.createAdmin);
router.post("/login", adminController.adminLogin);
router.put("/update/:adminId", adminController.editAdmin);
router.get("/get-all-admins", adminController.getAllAdmins);
router.delete("/delete-admin", adminController.deleteAdmin);

//WorkShop
router.post("/workshop/create", adminWorkshopController.createWorkshop);
router.get("/workshop/get-all", adminWorkshopController.getAllWorkshops);
router.post("/workshop/update-slot", adminWorkshopController.updateSlot);
router.post("/workshop/add-slot", adminWorkshopController.addSlot);
router.post("/workshop/remove-slot", adminWorkshopController.removeSlot);

//User Controllers
router.put(
  "/user/update-payment-status/:userId",
  adminUserController.toggleUserPaymentStatus
);
router.put(
  "/user/update-payment-status/additional-people/:userId/:personId",
  adminUserController.toggleAdditionalPersonPaymentStatus
);
router.put(
  "/user/edit/:id",
  uploadUserPic.single('profilePic'),
  adminUserController.editUserDetails
);

router.get("/get-all-users", adminUserController.getAllUsers);
router.delete("/delete-user", adminUserController.deleteOneUser);
router.get(
  "/get-all-additional-people",
  adminUserController.getAllAdditionalPeople
);
router.get(
  "/speaker/get-all-speakersList",
  adminUserController.getAllSpeakersList
);

// User Registration Category
router.get(
  "/regi-category/get-all",
  adminUserRegiCategoryController.getAllRegistrationCategories
);
router.post(
  "/regi-category/create",
  adminUserRegiCategoryController.createRegistrationCategory
);
router.put(
  "/regi-category/edit/:id",
  adminUserRegiCategoryController.editRegistrationCategory
);
router.delete(
  "/regi-category/delete/:id",
  adminUserRegiCategoryController.deleteRegistrationCategory
);

//Doctor Numbers
router.post("/doc-number/create", adminDocNumberController.createDoctorNumber);
router.post(
  "/doc-number/create-many",
  adminDocNumberController.createBulkDoctorNumbers
);
router.get("/doc-number/get-all", adminDocNumberController.getAllDoctorNumbers);
router.get("/doc-number/get/:id", adminDocNumberController.getDoctorNumberById);
router.put(
  "/doc-number/update/:id",
  adminDocNumberController.updateDoctorNumber
);
router.get("/doc-number/search", adminDocNumberController.searchDoctorNumber);
router.delete(
  "/doc-number/delete/:id",
  adminDocNumberController.deleteDoctorNumber
);

// Category Routes
router.post("/category", adminCategoryController.createCategory);
router.get("/categories", adminCategoryController.getCategories);
router.put("/category/:id", adminCategoryController.editCategory);
router.delete("/category/:id", adminCategoryController.deleteCategory);
router.get("/category/search", adminCategoryController.searchCategories);

// SubCategory Routes
router.post("/subcategory", adminCategoryController.createSubCategory);
router.get("/subcategories", adminCategoryController.getSubCategories);
router.put("/subcategory/:id", adminCategoryController.editSubCategory);
router.delete("/subcategory/:id", adminCategoryController.deleteSubCategory);
router.get("/subcategory/search", adminCategoryController.searchSubCategories);

//Paper Abstract
router.get("/get-all-abstracts", adminPaperAbstractController.getAllAbstracts);
router.get(
  "/get-all-presentation",
  adminPaperAbstractController.getAllPresentations
);
router.get("/get-all-posters", adminPaperAbstractController.getAllPosters);
router.post("/change-status", adminPaperAbstractController.updateStatus);
router.put(
  "/assign-judges/:abstractId",
  adminPaperAbstractController.assignJudges
);
router.post(
  "/assign-group/:abstractId",
  adminPaperAbstractController.assignGroups
);
router.post(
  "/abstracts/select-for-top-six",
  adminPaperAbstractController.selectForTopSix
);
router.post(
  "/abstracts/select-for-top-twenty-five",
  adminPaperAbstractController.selectForTopTwentyFive
);
router.post(
  "/abstracts/unselect-from-top-six",
  adminPaperAbstractController.unSelectFormTopSix
);
router.post(
  "/abstracts/unselect-from-top-twenty-five",
  adminPaperAbstractController.unSelectFormTopTwentyFive
);
router.get("/abstracts/top-six", adminPaperAbstractController.getTopTopSixList);
router.get(
  "/abstracts/top-twenty-five",
  adminPaperAbstractController.getTopTopTwentyFiveList
);
router.put(
  "/abstracts/update/:abstractId",
  adminPaperAbstractController.updateAbstract
);

router.post(
  "/abstracts/temp-select-top-6",
  adminPaperAbstractController.tempSelectForTopSix
);
router.post(
  "/abstracts/temp-select-top-25",
  adminPaperAbstractController.tempSelectForTopTwentyFive
);
router.post(
  "/abstracts/temp-unselect-top-6",
  adminPaperAbstractController.tempUnSelectForTopSix
);
router.post(
  "/abstracts/temp-unselect-top-25",
  adminPaperAbstractController.tempUnSelectForTopTwentyFive
);
router.get(
  "/abstracts/temp-selected-top-6",
  adminPaperAbstractController.getTempSelectForTopSixList
);
router.get(
  "/abstracts/temp-selected-top-25",
  adminPaperAbstractController.getTempSelectForTopTwentyFive
);

//Poster
router.get("/poster/get-all-posters", adminPosterController.getAllPosters);
router.post(
  "/poster/assign-group/:posterId",
  adminPosterController.assignGroups
);
router.post(
  "/poster/select-for-top-twenty-five",
  adminPosterController.selectForTopTwentyFive
);
router.post(
  "/poster/unselect-from-top-twenty-five",
  adminPosterController.unSelectFormTopTwentyFive
);
router.get(
  "/poster/top-twenty-five",
  adminPosterController.getTopTopTwentyFiveList
);
router.post("/poster/change-status", adminPosterController.updateStatus);
router.post(
  "/poster/select-for-top-six",
  adminPosterController.selectForTopSix
);
router.post(
  "/poster/unselect-from-top-six",
  adminPosterController.unSelectFormTopSix
);
router.get("/poster/top-six", adminPosterController.getTopTopSixList);
router.put("/poster/update/:posterId", adminPosterController.updatePoster);
router.post(
  "/poster/temp-select-top-6",
  adminPosterController.tempSelectForTopSix
);
router.post(
  "/poster/temp-select-top-25",
  adminPosterController.tempSelectForTopTwentyFive
);
router.post(
  "/poster/temp-unselect-top-6",
  adminPosterController.tempUnSelectForTopSix
);
router.post(
  "/poster/temp-unselect-top-25",
  adminPosterController.tempUnSelectForTopTwentyFive
);
router.get(
  "/poster/temp-selected-top-6",
  adminPosterController.getTempSelectForTopSixList
);
router.get(
  "/poster/temp-selected-top-25",
  adminPosterController.getTempSelectForTopTwentyFive
);

//Judge
router.post("/create-judge", adminJudgeController.createJudge);
router.post("/judge-login", adminJudgeController.judgeLogin);
router.get("/get-all-judges", adminJudgeController.getAllJudges);
router.put("/judge/update/:judgeId", adminJudgeController.updateJudge);
router.delete("/delete/:judgeId", adminJudgeController.deleteJudge);
router.post("/forgot-password", adminJudgeController.forgetPassword);
router.post("/verify-code", adminJudgeController.verifyCode);
router.get(
  "/get-assigned-abstracts/:judgeId",
  adminJudgeController.getJudgeAbstract
);
router.post("/submit-marks/:abstractId", adminJudgeController.submitMarks);
router.get(
  "/get-assigned-posters/:judgeId",
  adminJudgeController.getJudgePosters
);
router.post(
  "/submit-poster-marks/:posterId",
  adminJudgeController.submitPosterMarks
);

//Judge Groups
router.post("/create-group", adminJudgeController.createGroup);
router.get("/get-all-groups", adminJudgeController.getAllGroups);
router.put("/edit-group/:groupId", adminJudgeController.updateGroup);
router.delete("/delete-group/:groupId", adminJudgeController.deleteGroup);
router.post(
  "/add-judge/:groupId/judges/:judgeId",
  adminJudgeController.addJudgeToGroup
);
router.delete(
  "/delete-judge/:groupId/judges/:judgeId",
  adminJudgeController.removeJudgeFromGroup
);

// Speaker Abstarct
router.get(
  "/speaker/get-all-abstracts",
  adminSpeakerAbstarctController.getAllAbstracts
);
router.put(
  "/speaker/abstracts/update/:abstractId",
  adminSpeakerAbstarctController.updateAbstract
);
router.post(
  "/speaker/abstracts/selected",
  adminSpeakerAbstarctController.selectedAbstract
);
router.post(
  "/speaker/abstracts/un-select",
  adminSpeakerAbstarctController.unSelectAbstract
);

// event Info
router.post("/event-info/create", adminEventInfoController.createEvent);
router.get("/event-info/get-all", adminEventInfoController.getAllEvents);
router.put("/event-info/edit/:id", adminEventInfoController.updateEvent);
router.delete("/event-info/delete/:id", adminEventInfoController.deleteEvent);

router.get("/dashboard/statistics", async (req, res) => {
  try {
    const stats = await User.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          count: 1,
        },
      },
    ]);

    const salutationStats = await User.aggregate([
      {
        $group: {
          _id: "$salutation",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          salutation: "$_id",
          count: 1,
        },
      },
    ]);

    const genderStats = await User.aggregate([
      {
        $group: {
          _id: "$gender",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          gender: "$_id",
          count: 1,
        },
      },
    ]);

    const foodCategoryStats = await User.aggregate([
      {
        $group: {
          _id: "$foodCategory",
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          foodCategory: "$_id",
          count: 1,
        },
      },
    ]);

    const categoryFoodStats = await User.aggregate([
      {
        $group: {
          _id: { category: "$category", foodCategory: "$foodCategory" },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          category: "$_id.category",
          foodCategory: "$_id.foodCategory",
          count: 1,
        },
      },
    ]);

    const additionalPeopleCount = await User.aggregate([
      {
        $project: {
          additionalPeopleCount: { $size: "$additionalPeople" },
        },
      },
      {
        $group: {
          _id: null,
          totalAdditionalPeople: { $sum: "$additionalPeopleCount" },
        },
      },
      {
        $project: {
          _id: 0,
          totalAdditionalPeople: 1,
        },
      },
    ]);

    const totalAdditionalPeople =
      additionalPeopleCount[0]?.totalAdditionalPeople || 0;

    const indianForeignStats = stats.filter(
      (item) =>
        item.category === "Indian_Delegate" ||
        item.category === "Foreign_Delegate"
    );

    indianForeignStats.push({
      count: totalAdditionalPeople,
      category: "Additional Members",
    });

    res.status(200).json({
      indianForeignStats,
      salutationStats,
      genderStats,
      foodCategoryStats,
      categoryFoodStats,
    });
  } catch (error) {
    console.error("Error fetching statistics: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/get-all-payments", async (req, res) => {
  try {
    const allPayments = await Payment.find().populate("userId");
    res.status(200).json({
      total: allPayments.length,
      data: {
        allPayments,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching payments" });
  }
});

router.get("/get-one-payment", async (req, res) => {
  const { userId } = req.body;
  try {
    const getPayment = await Payment.findOne({ userId: userId });

    if (!getPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.status(200).json({
      getPayment,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching payment" });
  }
});

module.exports = router;
