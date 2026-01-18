const mongoose = require('mongoose');

const exhibitorAttendanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  exhibitorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Exhibitor',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  }
}, { timestamps: true });


const ExhibitorAttendance = mongoose.model('ExhibitorAttendance', exhibitorAttendanceSchema);

ExhibitorAttendance.collection.createIndex({ userId: 1, exhibitorId: 1 });

module.exports = ExhibitorAttendance;