const service = require('../../services/attendanceService');

exports.create = async (req, res) => {
  try {
    const { userId, scannerId } = req.body;

    if (!userId || !scannerId) {
      return res.status(400).json({ message: 'userId and scannerId are required' });
    }

    const now = new Date();

    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().split(' ')[0];

    const attendance = await service.markAttendance({ userId, scannerId, date, time });
    res.status(201).json({success:true, message:"attendance added", data:attendance});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const attendances = await service.getAttendance();
    res.json({success:true, message:"get all attendance", data:attendances});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
