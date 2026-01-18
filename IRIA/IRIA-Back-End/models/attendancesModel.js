const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  scannerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ScannerProfile',
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Attendance  = mongoose.model('Attendance', attendanceSchema);

Attendance.collection.createIndex({ userId: 1, scannerId: 1 });

module.exports = Attendance;
