const { getNonSpeakerSchedulesService } = require('../../services/delegateService');

const getNonSpeakerSchedules = async (req, res) => {
  try {
    const result = await getNonSpeakerSchedulesService();
    res.status(200).json({ success: true, message: "Retrieved Successfully", data:result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getNonSpeakerSchedules };
