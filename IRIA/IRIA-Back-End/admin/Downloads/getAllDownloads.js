const {getAllDownloads} = require('../../services/downloadsService');

const fetchAllDownloads = async (req, res) => {
  try {
    const downloads = await getAllDownloads();
    res.status(200).json({ success: true, message:"Retrieved Successfully", data:downloads });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};
module.exports = {fetchAllDownloads};
