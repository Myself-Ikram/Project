const mongoose = require("mongoose");
const Quiz = require("../models/quizModel");
const QuizAnswer = require("../models/quizAnswerModel");
const Day = require("../models/dayModel");

const createQuiz = async (data) => {
  const quiz = new Quiz(data);
  return await quiz.save();
};

const getAllQuizzes = async () => {
  return await Quiz.find().populate("dayId", "-__v -createdAt -updatedAt");
};

const getQuizById = async (id) => {
  return await Quiz.findById(id).populate("dayId", "-__v -createdAt -updatedAt");
};

const updateQuiz = async (id, data) => {
  return await Quiz.findByIdAndUpdate(id, data, { new: true });
};

const deleteQuiz = async (id) => {
  return await Quiz.findByIdAndDelete(id);
};

const fetchTodayQuizzes = async (dayId) => {

  const dayObject = await Day.findById(dayId);
  if (!dayObject) {
    return null;
  }

  const dayDate = new Date(dayObject.date).toISOString().split("T")[0];

  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  if (dayDate !== today) {
    return null;
  }

  const quizzes = await Quiz.find({ dayId: dayId, status: "active" });

  if (quizzes.length === 0) {
    return [];
  }

  const totalQuestions = dayObject.total_questions || 0;
  const count = Math.min(quizzes.length, totalQuestions);

  for (let i = quizzes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [quizzes[i], quizzes[j]] = [quizzes[j], quizzes[i]];
  }

  return quizzes.slice(0, count);
};

const submitQuizAnswers = async ({ userId, quizDayId, timeTaken, totalAnswers, correctAnswers,attemptedAnswers }) => {
  const existing = await QuizAnswer.findOne({ userId, quizDayId });
  if (existing) {
    throw new Error("Quiz already submitted for this user and day.");
  }

  const quizAnswer = new QuizAnswer({
    userId,
    quizDayId,
    timeTaken,
    totalAnswers,
    correctAnswers,
    attemptedAnswers
  });

  await quizAnswer.save();
  return quizAnswer;
};

const getTopUsersPerDay = async () => {
  const result = await QuizAnswer.aggregate([
    {
      $addFields: {
        timeInSeconds: {
          $let: {
            vars: {
              parts: { $split: ["$timeTaken", ":"] }
            },
            in: {
              $add: [
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 0] } }, 3600] },
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 1] } }, 60] },
                { $toInt: { $arrayElemAt: ["$$parts", 2] } }
              ]
            }
          }
        }
      }
    },
    {
      $sort: {
        quizDayId: 1,
        correctAnswers: -1,
        timeInSeconds: 1
      }
    },
    {
      $group: {
        _id: "$quizDayId",
        users: {
          $push: {
            userId: "$userId",
            correctAnswers: "$correctAnswers",
            totalAnswers: "$totalAnswers",
            attemptedAnswers: "$attemptedAnswers",
            timeTaken: "$timeTaken"
          }
        }
      }
    },
    {
      $project: {
        quizDayId: "$_id",
        topUsers: { $slice: ["$users", 10] },
        _id: 0
      }
    },
    { $unwind: "$topUsers" },
    {
      $lookup: {
        from: "users",
        localField: "topUsers.userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        "topUsers.fullName": {
          $trim: {
            input: {
              $concat: [
                { $ifNull: ["$user.firstName", ""] },
                " ",
                { $ifNull: ["$user.middleName", ""] },
                " ",
                { $ifNull: ["$user.lastName", ""] }
              ]
            }
          }
        },
        "topUsers.profilePic": { $ifNull: ["$user.profilePic", ""] }
      }
    },
    {
      $group: {
        _id: "$quizDayId",
        topUsers: { $push: "$topUsers" }
      }
    },
    {
      $project: {
        quizDayId: "$_id",
        topUsers: 1,
        _id: 0
      }
    }
  ]);

  return result;
};

const getOverallTopUsers = async () => {
  const result = await QuizAnswer.aggregate([
    {
      $addFields: {
        timeInSeconds: {
          $let: {
            vars: {
              parts: { $split: ["$timeTaken", ":"] }
            },
            in: {
              $add: [
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 0] } }, 3600] },
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 1] } }, 60] },
                { $toInt: { $arrayElemAt: ["$$parts", 2] } }
              ]
            }
          }
        }
      }
    },
    {
      $sort: {
        correctAnswers: -1,
        timeInSeconds: 1
      }
    },
    { $limit: 10 },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "days",
        localField: "quizDayId",
        foreignField: "_id",
        as: "day"
      }
    },
    { $unwind: { path: "$day", preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        fullName: {
          $trim: {
            input: {
              $concat: [
                { $ifNull: ["$user.firstName", ""] }, " ",
                { $ifNull: ["$user.middleName", ""] }, " ",
                { $ifNull: ["$user.lastName", ""] }
              ]
            }
          }
        },
        profilePic: { $ifNull: ["$user.profilePic", ""] }
      }
    },
    {
      $project: {
        userId: 1,
        fullName: 1,
        profilePic: 1,
        correctAnswers: 1,
        totalAnswers: 1,
        attemptedAnswers: 1,
        timeTaken: 1,
        day: {
          name: "$day.name",
          date: "$day.date"
        }
      }
    }
  ]);

  return result;
};

const getoverallUsers = async () => {
  const result = await QuizAnswer.aggregate([
    {
      $addFields: {
        timeInSeconds: {
          $let: {
            vars: {
              parts: { $split: ["$timeTaken", ":"] }
            },
            in: {
              $add: [
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 0] } }, 3600] },
                { $multiply: [{ $toInt: { $arrayElemAt: ["$$parts", 1] } }, 60] },
                { $toInt: { $arrayElemAt: ["$$parts", 2] } }
              ]
            }
          }
        }
      }
    },
    {
      $sort: {
        correctAnswers: -1,
        timeInSeconds: 1
      }
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "days",
        localField: "quizDayId",
        foreignField: "_id",
        as: "day"
      }
    },
    { $unwind: { path: "$day", preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        fullName: {
          $trim: {
            input: {
              $concat: [
                { $ifNull: ["$user.firstName", ""] }, " ",
                { $ifNull: ["$user.middleName", ""] }, " ",
                { $ifNull: ["$user.lastName", ""] }
              ]
            }
          }
        },
        profilePic: { $ifNull: ["$user.profilePic", ""] }
      }
    },
    {
      $project: {
        userId: 1,
        fullName: 1,
        profilePic: 1,
        correctAnswers: 1,
        totalAnswers: 1,
        attemptedAnswers: 1,
        timeTaken: 1,
        day: {
          name: "$day.name",
          date: "$day.date"
        }
      }
    }
  ]);

  return result;
};

const checkQuizSubmission = async (userId, quizDayId) => {
  const existing = await QuizAnswer.findOne({ userId, quizDayId });
  return !!existing;
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
  fetchTodayQuizzes,
  submitQuizAnswers,
  getTopUsersPerDay,
  getOverallTopUsers,
  getoverallUsers,
  checkQuizSubmission
};
