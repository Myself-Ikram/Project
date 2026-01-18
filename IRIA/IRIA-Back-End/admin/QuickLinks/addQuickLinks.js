const {createQuickLink} = require('../../services/quickLinkService');

const addQuickLink = async (req, res) => {
  try {
    const { title } = req.body;
    if (!req.file) return res.status(400).json({ message: 'File is required' });

    const filePath = `uploads/quickLinks/${req.file.filename}`;
    const newQuickLink = await createQuickLink(title, filePath);

    res.status(201).json({success:true, message: 'QuickLink created', quickLink: newQuickLink });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {addQuickLink};
