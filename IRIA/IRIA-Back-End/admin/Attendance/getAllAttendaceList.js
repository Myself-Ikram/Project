const attendanceService = require('../../services/attendanceService');

exports.getUserAttendanceStatus = async (req, res) => {
  try {
    const data = await attendanceService.getUserAttendanceStatus();
    res.status(200).json({
      success: true,
      message: 'User attendance status fetched successfully',
      data
    });
  } catch (error) {
    console.error('Error in getUserAttendanceStatus:', error);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};
