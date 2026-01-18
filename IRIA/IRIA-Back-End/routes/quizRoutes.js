const express = require("express");
const router = express.Router();
const {addQuiz} = require("../admin/QuizController/createQuiz.js");
const {fetchAllQuizzes} = require("../admin/QuizController/getAllQuiz.js");
const {fetchQuizById} = require("../admin/QuizController/getQuizById.js");
const {editQuiz} = require("../admin/QuizController/updateQuiz.js");
const {removeQuiz} = require("../admin/QuizController/deleteQuiz.js");
const {getTodayQuizByDayId} = require("../admin/QuizController/getTodayQuiz.js");
const {saveQuizAnswers} = require("../admin/QuizController/submitQuizAnswers.js");
const {fetchTopUsersPerDay} = require("../admin/QuizController/topUserPerDay.js");
const {fetchOverallTopUsers} = require("../admin/QuizController/fetchOverallTopUsers.js");
const {checkEligibilityForQuiz} = require("../admin/QuizController/checkEligibilityForQuiz.js");

const { createUploadMiddleware } = require("../utils/imageUpload.js");
const { fetchOverallUsers } = require("../admin/QuizController/fetchOverallUsers.js");

const upload = createUploadMiddleware("questionImages");

router.post("/", upload.single("image"), addQuiz);
router.post("/save", saveQuizAnswers);
router.get("/top-users", fetchTopUsersPerDay);
router.get("/overall-top-user", fetchOverallTopUsers);
router.get("/overall-user", fetchOverallUsers);
router.post("/check-availability", checkEligibilityForQuiz);
router.get("/today-quiz/:dayId", getTodayQuizByDayId);
router.get("/", fetchAllQuizzes);
router.get("/:id", fetchQuizById);
router.patch("/:id", upload.single("image"), editQuiz);
router.delete("/:id", removeQuiz);

module.exports = router;
