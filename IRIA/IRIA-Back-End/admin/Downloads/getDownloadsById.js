const {getDownloadById} = require('../../services/downloadsService');

const fetchDownloadById = async (req, res) => {
  try {
    const download = await getDownloadById(req.params.id);
    if (!download) return res.status(404).json({ message: 'Download not found' });

    res.status(200).json({success: true, message:"Retrieved Successfully", data: download });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {fetchDownloadById};