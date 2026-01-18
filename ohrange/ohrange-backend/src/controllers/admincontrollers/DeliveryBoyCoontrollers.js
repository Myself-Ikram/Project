
const express = require('express');
const router = express.Router();
const DeliveryUser = require('../../models/deliveryModels/deliveryuserRegisterModel');

// ============================
// Get All Delivery Users
// ============================
exports.getAllDeliveryUsers = async (req, res) => {
    try {
        const users = await DeliveryUser.find({ vendorId: req.decoded.id }, 'username email phoneNumber profileImage') // Add projection here
            .sort({ createdAt: -1 })
            .populate('vendorId', 'username phoneNumber'); // latest first

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        console.error('Error fetching delivery users:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch delivery users'
        });
    }
};

// ============================
// Approve Delivery User by ID
// ============================
exports.approveDeliveryUser = async (req, res) => {
    const { id, status } = req.params;
    const { vendorId, type } = req.query


    try {
        const user = await DeliveryUser.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'Delivery user not found'
            });
        }
        user.isApproved = status === 'approve' ? true : false;
        user.vendorId = vendorId ? vendorId : undefined
        user.salaryType = status === 'approve' ? type || 'salary' : undefined

        await user.save();

        res.status(200).json({
            success: true,
            message: 'User approved successfully',
            user
        });

    } catch (error) {
        console.error('Error approving delivery user:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to approve delivery user'
        });
    }
};
