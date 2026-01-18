const VendorSupport = require('../../models/vendorModels/VendorSupportModel');
const mongoose = require('mongoose');

// POST: Create a support ticket
exports.createVendorSupport = async (req, res) => {
  try {
    const newTicket = new VendorSupport(req.body);
    const savedTicket = await newTicket.save();
    res.status(201).json(savedTicket);
  } catch (err) {
    res.status(400).json({ message: 'Ticket creation failed', error: err });
  }
};

// GET: Get all support tickets (optional: filter by vendorId or status)
exports.getVendorSupportTickets = async (req, res) => {
  try {
    const filters = {};
    if (req.query.vendorId) filters.vendorId = req.query.vendorId;
    if (req.query.status) filters.status = req.query.status;

    const tickets = await VendorSupport.find(filters).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch tickets', error: err });
  }
};

// PATCH: Update a support ticket (e.g. change status)
exports.updateVendorSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    console.log("Updating ticket:", id, updates);

    const updatedTicket = await VendorSupport.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedTicket) {
      return res.status(404).json({ message: 'Support ticket not found' });
    }

    // Explicit 200 response
    res.status(200).json({message:"Ticket cleared successfully",updatedTicket});
  } catch (err) {
    res.status(400).json({ message: 'Failed to update ticket', error: err.message });
  }
};


// DELETE: Remove a ticket
exports.deleteVendorSupportTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await VendorSupport.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Support ticket not found' });
    }

    res.json({ message: 'Support ticket deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete ticket', error: err });
  }
};
