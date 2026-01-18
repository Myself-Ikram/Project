const {deleteDownload} = require('../../services/downloadsService');

const deleteDownloads = async (req, res) => {
  try {
    const success = await deleteDownload(req.params.id);
    if (!success) return res.status(404).json({ message: 'Download not found' });

    res.status(200).json({success:true, message: 'Download deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};

module.exports = {deleteDownloads};