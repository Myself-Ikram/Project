const {updateQuickLink} = require('../../services/quickLinkService');

const updateQuickLinks = async (req, res) => {
  try {
    const { title } = req.body;
    const filePath = req.file ? `uploads/quickLinks/${req.file.filename}` : undefined;

    const updatedQuickLink = await updateQuickLink(req.params.id, title, filePath);
    if (!updatedQuickLink) return res.status(404).json({ message: 'QuickLink not found' });

    res.status(200).json({ success:true, message: 'QuickLink updated', quickLink: updatedQuickLink });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {updateQuickLinks};