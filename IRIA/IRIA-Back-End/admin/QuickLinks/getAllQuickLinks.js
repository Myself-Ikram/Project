const {getAllQuickLinks} = require('../../services/quickLinkService');

const fetchAllQuickLinks = async (req, res) => {
  try {
    const quickLinks = await getAllQuickLinks();
    res.status(200).json({ success: true, message:"Retrieved Successfully", data:quickLinks });
  } catch (err) {
    console.error(err);
    res.status(500).json({success:false, message: 'Server error' });
  }
};
module.exports = {fetchAllQuickLinks};
