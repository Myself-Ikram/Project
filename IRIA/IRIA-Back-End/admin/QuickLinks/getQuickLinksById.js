const {getQuickLinkById} = require('../../services/quickLinkService');

const fetchQuickLinkById = async (req, res) => {
  try {
    const quickLink = await getQuickLinkById(req.params.id);
    if (!quickLink) return res.status(404).json({ message: 'QuickLink not found' });

    res.status(200).json({success: true, message:"Retrieved Successfully", data: quickLink });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {fetchQuickLinkById};