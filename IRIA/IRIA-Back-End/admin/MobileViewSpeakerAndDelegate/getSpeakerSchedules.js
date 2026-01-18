const { getSpeakerSchedulesService } = require('../../services/delegateService');

const getSpeakerSchedules = async (req, res) => {
  try {
    const result = await getSpeakerSchedulesService();
    res.status(200).json({success:true, message:"Retrieved Successfully", data:result});
  } catch (error) {
    res.status(500).json({ success:false, message: error.message });
  }
};

module.exports = { getSpeakerSchedules };
