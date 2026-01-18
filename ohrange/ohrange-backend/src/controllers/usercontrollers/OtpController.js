const User = require('../../models/userModels/UserRegister');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const crypto = require('crypto');

const apiUrl = 'http://sms.a2zsms.in/api.php';   
  const senderId = 'APACEH'; 
  const apiUsername = 'Aptapace'; 
  const apiPassword = '794070';
  const templateId = '1707174072461721251';
  const peid = '1701174071721340048';
  let otpStore = {};

exports.UsersendOtp = async (req, res) => {
  const { phoneNumber } = req.body;

  if (!phoneNumber) {
    return res.status(400).json({ success: false, error: 'Phone number is required' });
  }

  try {
    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    otpStore[phoneNumber] = otp;
    console.log(`Stored OTP for ${phoneNumber}: ${otp}`);

    // Replace with your SMS API details
    const response = await axios.get(apiUrl, {
      params: {
        username: apiUsername,
        password: apiPassword,
        to: phoneNumber,
        from: senderId,
        message:`Use OTP ${otp} for Registration, Don't share to anyone. Thankyou APTAPACE.`,
        PEID: peid,
        templateid: templateId
      }
    });

    console.log('Response from SMS provider:', response.data);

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

exports.UserverifyOtp = async (req, res) => {
  const { verificationId, otp, deviceToken } = req.body;

  const cleanPhone = verificationId?.trim();
  const cleanOtp = otp?.toString();

  // Input validation
  if (!cleanPhone || !cleanOtp) {
    return res.status(400).json({
      success: false,
      error: 'Verification ID and OTP are required'
    });
  }

  const storedOtp = otpStore[cleanPhone];
  console.log(`Stored OTP for ${cleanPhone}: ${storedOtp}, Received OTP: ${cleanOtp}`);

  if (storedOtp !== cleanOtp) {
    return res.status(400).json({
      success: false,
      error: 'Invalid OTP'
    });
  }

  try {
    // OTP matched, remove it from store
    delete otpStore[cleanPhone];

    // Check if user exists
    let user = await User.findOne({ phoneNumber: cleanPhone });

    if (!user) {
      user = new User({
        phoneNumber: cleanPhone,
        deviceToken
      });
      await user.save();
    } else if (deviceToken) {
      user.deviceToken = deviceToken;
      await user.save();
    }

    // Generate JWT token
    const authToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'yourSecretKey',
      { expiresIn: '75h' }
    );

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully',
      token: authToken,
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


exports.UserloginwithToken = async(req,res) =>{
    const { token } = req.body;
  if (!token) {
    return res.status(400).json({ success: false, message: 'Token is required' });
  } 
  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'yourSecretKey');
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    // Return the user details and a new token (if needed)
    const newAuthToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'yourSecretKey', { expiresIn: '1h' });

    res.json({
      success: true,
      token: newAuthToken, // Optional: Issue a new token if you want to refresh it
      user: {
        userId: user._id.toString(),
        username: user.username,
        phoneNumber: user.phoneNumber,
        profileImage: user.profileImage || null,
      },
    });
  } catch (error) {
    console.error('Error verifying token:', error);
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};
