const Attendance = require("../models/attendancesModel");
const User = require("../models/userModel");
const Scanner = require("../models/scannerProfileModel");
const Exhibitor = require("../models/exhibitorModel");
const ExhibitorAttendance = require('../models/exhibitorAttendanceModel');
const mongoose = require("mongoose");

const markAttendance = async ({ userId, scannerId, date, time }) => {
  const existing = await Attendance.findOne({ userId, scannerId });
  if (existing) {
    throw new Error("Attendance already marked for this user");
  }
  return await Attendance.create({ userId, scannerId, date, time });
};

const getAttendance = async () => {
  const records = await Attendance.find()
    .populate("userId", "firstName middleName lastName")
    .populate("scannerId", "name booth");

  return records.map((att) => {
    const user = att.userId;
    const { firstName = "", middleName = "", lastName = "" } = user || {};
    const fullName = [firstName, middleName, lastName]
      .filter((s) => s && s.trim())
      .join("");

    return {
      ...att.toObject(),
      userId: user ? { _id: user._id, fullName } : { _id: null, fullName: "" },
    };
  });
};

const getUserAttendanceStatus = async () => {
  let scanners = [],
    exhibitors = [];

  try {
    [scanners, exhibitors] = await Promise.all([
      Scanner.find({}, "_id name booth").lean(),
      Exhibitor.find({}, "_id name").lean(),
    ]);
  } catch (err) {
    scanners = [];
    exhibitors = [];
  }

  const scannerMap = (scanners || []).map((s) => ({
    _id: s._id.toString(),
    name: s.name,
  }));

  const exhibitorMap = (exhibitors || []).map((e) => ({
    _id: e._id.toString(),
    name: e.name,
  }));

  const pipeline = [
    {
      $project: {
        _id: 1,
        fullName: {
          $trim: {
            input: {
              $concat: [
                { $ifNull: ["$firstName", ""] },
                " ",
                { $ifNull: ["$middleName", ""] },
                " ",
                { $ifNull: ["$lastName", ""] },
              ],
            },
          },
        },
      },
    },
    {
      $lookup: {
        from: "attendances",
        localField: "_id",
        foreignField: "userId",
        as: "scannerAtts",
      },
    },
    {
      $lookup: {
        from: "exhibitorattendances",
        localField: "_id",
        foreignField: "userId",
        as: "exhibitorAtts",
      },
    },
    {
      $addFields: {
        scannerAttendance: {
          $map: {
            input: scannerMap,
            as: "scanner",
            in: {
              scannerId: "$$scanner._id",
              scannerName: "$$scanner.name",
              scannerBooth: "$$scanner.booth",
              attendance: {
                $let: {
                  vars: {
                    matched: {
                      $first: {
                        $filter: {
                          input: { $ifNull: ["$scannerAtts", []] },
                          as: "sa",
                          cond: {
                            $eq: [
                              "$$scanner._id",
                              { $toString: "$$sa.scannerId" },
                            ],
                          },
                        },
                      },
                    },
                  },
                  in: {
                    status: {
                      $cond: [{ $ifNull: ["$$matched", false] }, true, false],
                    },
                    _id: {
                      $cond: [
                        { $ifNull: ["$$matched", false] },
                        "$$matched._id",
                        null,
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        exhibitorAttendance: {
          $map: {
            input: exhibitorMap,
            as: "exhibitor",
            in: {
              exhibitorId: "$$exhibitor._id",
              exhibitorName: "$$exhibitor.name",
              attendance: {
                $let: {
                  vars: {
                    matched: {
                      $first: {
                        $filter: {
                          input: { $ifNull: ["$exhibitorAtts", []] },
                          as: "ea",
                          cond: {
                            $eq: [
                              "$$exhibitor._id",
                              { $toString: "$$ea.exhibitorId" },
                            ],
                          },
                        },
                      },
                    },
                  },
                  in: {
                    status: {
                      $cond: [{ $ifNull: ["$$matched", false] }, true, false],
                    },
                    _id: {
                      $cond: [
                        { $ifNull: ["$$matched", false] },
                        "$$matched._id",
                        null,
                      ],
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    {
      $project: {
        scannerAtts: 0,
        exhibitorAtts: 0,
      },
    },
  ];

  return await User.aggregate(pipeline).allowDiskUse(true);
};

const deleteEntity = async ({ scannerAttendanceId, exhibitorAttendanceId }) => {
  if (scannerAttendanceId) {
    return await Attendance.findByIdAndDelete(new mongoose.Types.ObjectId(scannerAttendanceId));
  }

  if (exhibitorAttendanceId) {
    return await ExhibitorAttendance.findByIdAndDelete(new mongoose.Types.ObjectId(exhibitorAttendanceId));
  }

  return null;
};

module.exports = {
  markAttendance,
  getAttendance,
  getUserAttendanceStatus,
  deleteEntity,
};
