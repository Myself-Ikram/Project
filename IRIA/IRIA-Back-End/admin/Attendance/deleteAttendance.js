const deleteByIdService = require('../../services/attendanceService');

exports.deleteEntity = async (req, res) => {
  try {
    const { scannerAttendanceId, exhibitorAttendanceId } = req.body;

    if (!scannerAttendanceId && !exhibitorAttendanceId) {
      return res.status(400).json({
        success: false,
        message: 'Either scannerAttendanceId or exhibitorAttendanceId is required.'
      });
    }

    const result = await deleteByIdService.deleteEntity({ scannerAttendanceId, exhibitorAttendanceId });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found or already deleted.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Attendance record deleted successfully.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
};
