const express = require('express');
const router = express.Router();
const ClientSupportMessage = require('../../models/ClientModels/ClientMessageModel');
const Client = require('../../models/ClientModels/ClientRegisterModel')
// POST: Create a new client support ticket
exports.CreateSupportMessage = async (req, res) => {
  try {
     const clientId = req.user.id;
    const { message } = req.body;
    const ticket = new ClientSupportMessage({ clientId, message });
    await ticket.save();
    res.status(201).json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// GET: Get all client support tickets
exports.GetAllClientMessages = async (req, res) => {
  try {
    const tickets = await ClientSupportMessage.find().populate({
      path: 'clientId',
      select: 'name number companyName companyType'
    });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// PATCH: Update ticket status or message
exports.UpdateClientMessages =  async (req, res) => {
  try {
    const updates = req.body;
    const updatedTicket = await ClientSupportMessage.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updatedTicket) return res.status(404).json({ error: "Ticket not found" });
    res.json(updatedTicket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
} 

// DELETE: Delete a ticket
exports.DeleteClientMessages=  async (req, res) => {
  try {
    const deleted = await ClientSupportMessage.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Ticket not found" });
    res.json({ message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

