const express = require('express');
const router = express.Router();
const controller = require('../admin/Attendance/attendanceController');
const attendanceList = require('../admin/Attendance/getAllAttendaceList');
const deleteAttendance = require('../admin/Attendance/deleteAttendance');

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/list', attendanceList.getUserAttendanceStatus);
router.delete("/", deleteAttendance.deleteEntity)

module.exports = router;
