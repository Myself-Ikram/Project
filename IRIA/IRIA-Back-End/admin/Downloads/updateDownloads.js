const {updateDownload} = require('../../services/downloadsService');

const updateDownloads = async (req, res) => {
  try {
    const { title } = req.body;
    const filePath = req.file ? `uploads/downloads/${req.file.filename}` : undefined;

    const updatedDownload = await updateDownload(req.params.id, title, filePath);
    if (!updatedDownload) return res.status(404).json({ message: 'Download not found' });

    res.status(200).json({ success:true, message: 'Download updated', download: updatedDownload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {updateDownloads};