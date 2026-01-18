const {deleteQuickLink} = require('../../services/quickLinkService');

const deleteQuickLinks = async (req, res) => {
  try {
    const success = await deleteQuickLink(req.params.id);
    if (!success) return res.status(404).json({ message: 'QuickLink not found' });

    res.status(200).json({success:true, message: 'QuickLink deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};

module.exports = {deleteQuickLinks};