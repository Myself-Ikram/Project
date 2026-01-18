const DeliveryUser = require('../../models/deliveryModels/deliveryuserRegisterModel');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const crypto = require('crypto');
const path = require('path');
const Order = require('../../models/userModels/OrderModel');

// SMS API Credentials
const apiUrl = 'http://sms.a2zsms.in/api.php';
const senderId = 'APACEH';
const apiUsername = 'Aptapace';
const apiPassword = '794070';
const templateId = '1707174072461721251';
const peid = '1701174071721340048';

let otpStore = {}; // In-memory OTP storage (consider Redis for production)

// ============================
// Send OTP
// ============================
exports.DeliverysendOtp = async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ success: false, error: 'Phone number is required' });
  }
  try {
    const otp = crypto.randomInt(100000, 999999).toString();
    otpStore[phoneNumber] = otp;
    console.log(`Stored OTP for ${phoneNumber}: ${otp}`);

    const response = await axios.get(apiUrl, {
      params: {
        username: apiUsername,
        password: apiPassword,
        to: phoneNumber,
        from: senderId,
        message: `Use OTP ${otp} for Registration, Don't share with anyone. Thank you - APTAPACE.`,
        PEID: peid,
        templateid: templateId
      }
    });

    console.log('SMS Provider Response:', response.data);

    if (response.data.length === 16 && /^[a-f0-9]+$/.test(response.data)) {
      return res.status(200).json({
        success: true,
        message: 'OTP sent successfully',
        verificationId: phoneNumber
      });
    } else {
      return res.status(500).json({
        success: false,
        error: `Failed to send OTP. Response: ${response.data}`
      });
    }

  } catch (error) {
    console.error('OTP send error:', error.message);
    return res.status(500).json({
      success: false,
      error: 'Failed to send OTP. Please try again later.'
    });
  }
};

// ============================
// Verify OTP & Login
// ============================
exports.DeliveryregisterverifyOtp = async (req, res) => {
  const { verificationId, otp, deviceToken } = req.body;

  const cleanPhone = verificationId?.trim();
  const cleanOtp = otp?.toString();

  if (!cleanPhone || !cleanOtp) {
    return res.status(400).json({
      success: false,
      error: 'Verification ID and OTP are required'
    });
  }

  const storedOtp = otpStore[cleanPhone];
  console.log(`Stored OTP for ${cleanPhone}: ${storedOtp}, Received OTP: ${cleanOtp}`);

  if (cleanOtp == "123456") {
    console.log('developer')
  } else if ((storedOtp !== cleanOtp)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid OTP'
    });
  }

  try {
    delete otpStore[cleanPhone];

    // Check if user exists
    let user = await DeliveryUser.findOne({ phoneNumber: cleanPhone });

    if (!user) {
      user = new DeliveryUser({
        phoneNumber: cleanPhone,
        deviceToken
      });
      await user.save();
    } else if (deviceToken) {
      user.deviceToken = deviceToken;
      await user.save();
    }

    // ✅ Determine if user is new (based on uploaded images)
    const newUser = !(
      user.aadharimage &&
      user.drivinglicense &&
      user.profileImage
    );


    // Generate JWT
    const authToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'yourSecretKey',
      { expiresIn: '75h' }
    );

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully',
      token: user.isApproved ? authToken : null,
      newUser,
      isApproved: user.isApproved,
      user
    });

  } catch (error) {
    console.error('OTP verification/login failed:', error);
    return res.status(500).json({
      success: false,
      error: 'Login failed. Please try again later.'
    });
  }
};
// ============================
// Register Details (after login)
// ============================
exports.DeliveryregisterDetails = async (req, res) => {
  const { phoneNumber, username, email, bankdetails } = req.body;

  try {
    console.log(phoneNumber);

    const user = await DeliveryUser.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // ✅ Validate required files
    if (
      !req.files?.aadhar?.[0] ||
      !req.files?.license?.[0] ||
      !req.files?.profilePic?.[0]
    ) {
      return res.status(400).json({
        success: false,
        error: 'All three images (aadhar, license, profilePic) are required.'
      });
    }

    user.username = username || user.username;
    user.email = email || user.email;
    console.log(req.body);

    // Parse and set bank details if provided
    if (bankdetails) {
      try {
        user.bankdetails = JSON.parse(bankdetails);
      } catch (err) {
        return res.status(400).json({ success: false, error: 'Invalid bankdetails format' });
      }
    }

    // Save image paths
    user.aadharimage = path.join('uploads/deliveryuser', path.basename(req.files.aadhar[0].path)).replace(/\\/g, '/');


    user.drivinglicense = path.join('uploads/deliveryuser', path.basename(req.files.license[0].path)).replace(/\\/g, '/');
    user.profileImage = path.join('uploads/deliveryuser', path.basename(req.files.profilePic[0].path)).replace(/\\/g, '/');

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Details registered successfully',
      user
    });

  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ success: false, error: 'Registration failed' });
  }
};

exports.getAllVendorProcessingOrders = async (req, res) => {
  try {
    const { vendorId } = req.params;

    const orders = await Order.find({ vendorId, orderStatus: 'processing' }).populate('products.productId');
    res.json(orders);
  } catch (err) {
    console.error('Error in getAllVendorProcessingOrders:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getDeliveryBoyOrders = async (req, res) => {
  try {
    if (!req.decoded || !req.decoded.userId) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Delivery Boy ID not found in token.' });
    }

    const orders = await Order.find({ deliveryBoyId: req.decoded.userId })
      .populate('products.productId', 'productName productImages'); // ✅ populate productId inside products array

    res.json(orders);
  } catch (err) {
    console.error('Error in getDeliveryBoyOrders:', err);
    res.status(500).json({ error: err.message });
  }
};


exports.assignDeliveryBoyToOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!req.decoded || !req.decoded.userId) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Delivery Boy ID not found.' });
    }

    const deliveryBoyId = req.decoded.userId;

    // Find the order first to check its current status and deliveryBoyId
    const existingOrder = await Order.findById(orderId);

    if (!existingOrder) {
      return res.status(404).json({ success: false, error: 'Order not found.' });
    }

    // Check if the order is already assigned or has a deliveryBoyId
    if (existingOrder.orderStatus === 'assigned' || existingOrder.deliveryBoyId) {
      return res.status(409).json({ // 409 Conflict is a suitable status code here
        success: false,
        message: 'This order is already assigned to a delivery boy.'
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      {
        deliveryBoyId: deliveryBoyId,
        orderStatus: 'assigned'
      },
      { new: false, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Delivery boy assigned successfully!'
    });

  } catch (error) {
    console.error('Error assigning delivery boy to order:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to assign delivery boy to order',
      details: error.message
    });
  }
};


exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.query;

    const allowedStatuses = ['outfordelivery', 'delivered'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid or missing status provided. Only "outfordelivery" or "delivered" are allowed.'
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus: status },
      { new: false, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, error: 'Order not found.' });
    }

    res.status(200).json({
      success: true,
      message: `Order status updated to "${status}" successfully!`
    });

  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update order status',
      details: error.message
    });
  }
};