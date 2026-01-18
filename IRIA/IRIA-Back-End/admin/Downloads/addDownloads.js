const {createDownload} = require('../../services/downloadsService');

const addDownload = async (req, res) => {
  try {
    const { title } = req.body;
    if (!req.file) return res.status(400).json({ message: 'File is required' });

    const filePath = `uploads/downloads/${req.file.filename}`;
    const newDownload = await createDownload(title, filePath);

    res.status(201).json({success:true, message: 'Download created', download: newDownload });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {addDownload};
