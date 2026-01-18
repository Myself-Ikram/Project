// routes/deliveryCostRoutes.js

const express = require('express');
const router = express.Router();
const DeliveryCost = require('../../models/adminModels/DeliveryCostModel');

// Create
exports.CreateDeliveryCost = async (req, res) => {
  try {
    const cost = new DeliveryCost(req.body);
    await cost.save();
    res.status(201).json(cost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Read all
exports.GetDeliveryCost = async (req, res) => {
  try {
    const cost = await DeliveryCost.findOne(); // Fetch one document only
    if (!cost) {
      return res.status(404).json({ error: 'Delivery cost not found' });
    }
    res.status(200).json(cost); // Send single object with status 200
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Read by ID
exports.GetDeliveryCostById = async (req, res) => {
  try {
    const cost = await DeliveryCost.findById(req.params.id);
    if (!cost) return res.status(404).json({ error: 'Not found' });
    res.json(cost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Update
exports.UpdateDeliveryCost= async (req, res) => {
  try {
    const updatedCost = await DeliveryCost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedCost) return res.status(404).json({ error: 'Not found' });
    res.json(updatedCost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
// Delete
exports.DeleteDeliveryCost=  async (req, res) => {
  try {
    const deleted = await DeliveryCost.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

