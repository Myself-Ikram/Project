const VentureDesign = require('../../models/Adminmodels/VentureDesignModel');
const VentureFaqs = require('../../models/Adminmodels/VentureFaqsModel');

// POST - Create new design
exports.createDesign = async (req, res) => {
  try {
    const { venture_id, plot } = req.body;

    const newDesign = new VentureDesign({ venture_id, plot });
    await newDesign.save();

    res.status(201).json(newDesign);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all venture designs
exports.getAllDesigns = async (req, res) => {
  try {
    const designs = await VentureDesign.find().populate('venture_id');
    res.status(200).json(designs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getByVentureId = async (req, res) => {
  try {
    const { venture_id } = req.params;

    const design = await VentureDesign.findOne({ venture_id }).populate('venture_id');

    res.status(200).json({ message: 'Success', data: design });
  } catch (err) {
    console.error('Error fetching VentureDesign by venture_id:', err);
    res.status(500).json({ error: err.message });
  }
};

// Get all FAQs for a venture
exports.getFaqsbyId = async (req, res) => {
  try {
    const { venture_id } = req.params;
    const data = await VentureFaqs.findOne({ venture_id });
    if (!data) return res.status(404).json({ message: 'FAQ document not found' });
    res.json(data.faqs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single design by ID
exports.getDesignById = async (req, res) => {
  try {
    const design = await VentureDesign.findById(req.params.id).populate('venture_id');
    if (!design) return res.status(404).json({ error: 'Design not found' });

    res.status(200).json(design);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH - Update design (e.g., plot info)
exports.updateDesign = async (req, res) => {
  try {
    const updatedDesign = await VentureDesign.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    if (!updatedDesign) return res.status(404).json({ error: 'Design not found' });

    res.status(200).json(updatedDesign);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE - Remove design
exports.deleteDesign = async (req, res) => {
  try {
    const deleted = await VentureDesign.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Design not found' });

    res.status(200).json({ message: 'Design deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.addPlot = async (req, res) => {
  try {
    const { id } = req.params; // VentureDesign _id
    const { plot } = req.body;

    if (!plot || !Array.isArray(plot) || plot.length === 0) {
      return res.status(400).json({ error: 'plot array is required with at least one plot object' });
    }

    const updated = await VentureDesign.findByIdAndUpdate(
      id,
      { $push: { plot: { $each: plot } } }, // Push all plots (even just 1)
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: 'VentureDesign not found' });

    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// PATCH: Update specific plot by label
exports.updatePlot = async (req, res) => {
  try {
    const { id, plotId } = req.params; // VentureDesign ID and Plot _id
    const updatedFields = req.body;

    const ventureDesign = await VentureDesign.findById(id);
    if (!ventureDesign) {
      return res.status(404).json({ error: 'VentureDesign not found' });
    }

    const plotIndex = ventureDesign.plot.findIndex(p => p._id.toString() === plotId);
    if (plotIndex === -1) {
      return res.status(404).json({ error: 'Plot not found' });
    }

    const existingPlot = ventureDesign.plot[plotIndex].toObject();

    const updatedPlot = {
      ...existingPlot,
      ...updatedFields,
      buyer: {
        ...existingPlot.buyer,
        ...updatedFields.buyer
      },
      points: updatedFields.points || existingPlot.points
    };

    ventureDesign.plot.set(plotIndex, updatedPlot);

    await ventureDesign.save();

    res.status(200).json({
      message: 'Plot updated successfully',
      updated: ventureDesign.plot[plotIndex]
    });
  } catch (err) {
    console.error('Update plot error:', err);
    res.status(500).json({ error: err.message });
  }
};


// DELETE: Remove a specific plot by label
exports.deletePlot = async (req, res) => {
  try {
    const { id, plotId } = req.params;

    const updated = await VentureDesign.findByIdAndUpdate(
      id,
      { $pull: { plot: { _id: plotId } } },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: 'VentureDesign or plot not found' });

    res.status(200).json({ message: 'Plot deleted successfully', data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
