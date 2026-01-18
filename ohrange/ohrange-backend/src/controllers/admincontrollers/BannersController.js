const Banner1 = require('../../models/adminModels/Bannersmodel'); 
// Create Banner1 with images
exports.CreateBanner1 = async (req, res) => {
  try {
    const { bannerType } = req.body;
    const images = req.files.map(file => ({ url: `/uploads/bannerimages/${file.filename}` }));

    const newBanner = new Banner1({
      bannerType,
      images,
    });

    const savedBanner = await newBanner.save();
    res.status(201).json(savedBanner);
  } catch (error) {
    console.error('CreateBanner1 Error:', error);
    res.status(500).json({ error: 'Failed to create banner' });
  }
};

  
// Get all banners
exports.getBanner1 = async (req, res) => {
  try {
    const banners = await Banner1.find();
    res.status(200).json(banners);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch banners' });
  }
};  

exports.editBanner1 = async (req, res) => {
  try {
    const { id } = req.params;
    const { removeImages } = req.body;
    const newImages = req.files.map(file => ({ url: `/uploads/bannerimages/${file.filename}` }));

    const banner = await Banner1.findById(id);
    if (!banner) return res.status(404).json({ error: 'Banner not found' });

    // Remove specified images
    if (removeImages && removeImages.length > 0) {
      banner.images = banner.images.filter(image => !removeImages.includes(image.url));
    }

    // Add new images
    banner.images.push(...newImages);

    const updatedBanner = await banner.save();
    res.status(200).json(updatedBanner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update banner' });
  }
};
