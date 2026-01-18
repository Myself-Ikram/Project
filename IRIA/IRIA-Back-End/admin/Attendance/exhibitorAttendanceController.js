const service = require('../../services/exhibitorAttendanceService');

exports.create = async (req, res) => {
  try {
    const { userId, exhibitorId } = req.body;

    if (!userId || !exhibitorId) {
      return res.status(400).json({ message: 'userId and exhibitorId are required' });
    }

    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().split(' ')[0];

    const attendance = await service.markAttendance({ userId, exhibitorId, date, time });
    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const attendances = await service.getAttendance();
    res.json({ success: true, message: "get all exhibitor attendance", data: attendances });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

