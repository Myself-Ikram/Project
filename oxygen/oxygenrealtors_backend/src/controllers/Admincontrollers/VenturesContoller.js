const Venture = require('../../models/Adminmodels/VentureModel');
const path = require('path');
const VentureDesign = require('../../models/Adminmodels/VentureDesignModel')
const VentureFaqs = require('../../models/Adminmodels/VentureFaqsModel')


function getCenteredSquareCoords(canvasWidth, canvasHeight, squareSize) {
  const centerX = canvasWidth / 2;
  const centerY = canvasHeight / 2;
  const halfSize = squareSize / 2;

  // Define 4 corner points of the square in clockwise order
  return [
    { x: centerX - halfSize, y: centerY - halfSize }, // top-left
    { x: centerX + halfSize, y: centerY - halfSize }, // top-right
    { x: centerX + halfSize, y: centerY + halfSize }, // bottom-right
    { x: centerX - halfSize, y: centerY + halfSize }  // bottom-left
  ];
}


exports.PostVentures = async (req, res) => {
  try {
    const { name, location, unitSize, developmentSize, description, height, width, unitSizeType, developmentSizeType, locationUrl } = req.body;

    let imagePath = null;
    if (req.file) {
      // Get just the filename from multer's file object
      const filename = req.file.filename;
      imagePath = path.join('/', 'uploads', 'ventureimages', filename).replace(/\\/g, '/');
    }

    const venture = new Venture({
      name,
      location,
      unitSize,
      developmentSize,
      image: imagePath,
      description,
      height, width, unitSizeType, developmentSizeType, locationUrl,
    });
    // Venture
    await venture.save();

    const points = getCenteredSquareCoords(width, height, 100)
    const newDesign = new VentureDesign({ venture_id: venture?._id, plot: [{ label: '1', points, type: 'plot' }] });
    // Venture Design
    await newDesign.save();

    const newFaqs = new VentureFaqs({
      venture_id: venture._id,
      faqs: []
    });
    // FAQs
    await newFaqs.save();

    res.status(201).json(venture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.GetAllVentures = async (req, res) => {
  try {
    const ventures = await Venture.find({ isDeleted: false });
    res.status(200).json(ventures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.GetVentureById = async (req, res) => {
  try {
    const venture = await Venture.findOne({ _id: req.params.id, isDeleted: false });
    if (!venture) return res.status(404).json({ error: 'Venture not found' });
    res.status(200).json(venture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.UpdateVenture = async (req, res) => {
  try {
    const { name, location, unitSize, developmentSize, description, isLive, height, width, developmentSizeType, unitSizeType, locationUrl } = req.body;

    const updates = { name, location, unitSize, developmentSize, description, height, width, unitSizeType, developmentSizeType, locationUrl };

    if (typeof isLive !== 'undefined') {
      updates.isLive = isLive;
    }

    if (req.file) {
      const filename = req.file.filename;
      const imagePath = path.join('/', 'uploads', 'ventureimages', filename).replace(/\\/g, '/');
      updates.image = imagePath;
    }

    const updatedVenture = await Venture.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true }
    );

    if (!updatedVenture) return res.status(404).json({ error: 'Venture not found' });

    res.status(200).json(updatedVenture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.SoftDeleteVenture = async (req, res) => {
  try {
    const deleted = await Venture.findByIdAndUpdate(
      req.params.id,
      { $set: { isDeleted: true } },
      { new: true }
    );
    if (!deleted) return res.status(404).json({ error: 'Venture not found' });
    res.status(200).json({ message: 'Venture soft-deleted', venture: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.UnregisteredGetData = async (req, res) => {
  try {
    // Fetch all Ventures that are live and not deleted
    const ventures = await Venture.find({ isLive: true, isDeleted: false });

    // Map through each venture and attach plot stats
    const enrichedVentures = await Promise.all(
      ventures.map(async (venture) => {
        // Find the corresponding VentureDesign
        const design = await VentureDesign.findOne({ venture_id: venture._id });

        let totalPlots = 0;
        let soldCount = 0;

        if (design && design.plot) {
          totalPlots = design.plot.length;
          soldCount = design.plot.filter(p => p.status === 'sold').length;
        }

        return {
          ...venture.toObject(),
          totalPlots,
          sold: soldCount
        };
      })
    );

    res.status(200).json(enrichedVentures);
  } catch (error) {
    console.error('Error fetching ventures:', error);
    res.status(500).json({ error: 'Server Error' });
  }
}