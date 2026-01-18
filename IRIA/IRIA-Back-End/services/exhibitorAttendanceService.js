const ExhibitorAttendance = require('../models/exhibitorAttendanceModel');

const markAttendance = async ({ userId, exhibitorId, date, time }) => {
  const existing = await ExhibitorAttendance.findOne({ userId, exhibitorId });
  if (existing) {
    throw new Error('Attendance already marked for this user and exhibitor');
  }
  return await ExhibitorAttendance.create({ userId, exhibitorId, date, time });
};

const getAttendance = async () => {
  const records = await ExhibitorAttendance.find()
    .populate('userId', 'firstName middleName lastName')
    .populate('exhibitorId', 'name');

  return records.map(att => {
    const user = att.userId;
    const { firstName = '', middleName = '', lastName = '' } = user || {};
    const fullName = [firstName, middleName, lastName].filter(Boolean).join('');

    return {
      ...att.toObject(),
      userId: user
        ? { _id: user._id, fullName }
        : { _id: null, fullName: '' },
    };
  });
};

module.exports = {
  markAttendance,
  getAttendance,
};
