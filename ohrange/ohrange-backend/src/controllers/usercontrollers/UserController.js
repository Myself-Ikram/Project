const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../../models/userModels/UserRegister');

exports.Userregister = async (req, res) => {
  console.log('Received register request:', req.body);
  const { phoneNumber, email, username, isAppUser, password, address, deviceToken,walletBalance } = req.body;
  console.log('Received registration request:', { phoneNumber, email, username, isAppUser, deviceToken });
  try {
    // Check if user already exists by phone number or email
    let user = await User.findOne({ $or: [{ phoneNumber }, { email }] });
    console.log("Existing user check:", user);
    if (user) {
      return res.status(400).json({ error: 'This mobile number or email is already registered' });
    }

    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }

    // Log address and handle potential errors in address parsing
    console.log("Address received:", address);
    const parsedAddress = typeof address === 'string' ? JSON.parse(address) : address;

    // Create new user
    const newUser = new User({
      phoneNumber,
      email,
      isAppUser: isAppUser !== undefined ? isAppUser : true,
      username,
      password, // Password will be hashed in the pre-save hook
      profileImage: req.file ? req.file.filename : undefined,
      address: parsedAddress,
      walletBalance,
      deviceToken, // Save the device token in the user's record
    });

    console.log("New user object before save:", newUser);

    // Save the new user
    await newUser.save();
    console.log('New user registered successfully:', newUser);

    // Generate auth token
    const authToken = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET || 'yourSecretKey', { expiresIn: '1h' });

    // Respond with the token and user info
    res.status(201).json({
      token: authToken,
      user
    });
  } catch (error) {
    console.error('Registration failed:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

exports.Userlogin = async (req, res) => {
  const { phoneNumber, email, password, deviceToken } = req.body;
  console.log('Received login request for phone number or email:', phoneNumber || email);
  try {
    if (!password || (!phoneNumber && !email)) {
      return res.status(400).json({ success: false, message: 'Phone number/email and password are required.' });
    }
    const user = await User.findOne({ $or: [{ phoneNumber }, { email }] });
    if (!user) {
      console.error('User not found');
      return res.status(401).json({ success: false, message: 'Invalid phone number/email or password' });
    }
    console.log('Fetched user:', user);
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      console.error('Invalid password');
      return res.status(401).json({ success: false, message: 'Invalid phone number/email or password' });
    }
    if (deviceToken) {
      user.deviceToken = deviceToken;
      await user.save();
      console.log('Device token updated for user:', user._id);
    }
    const authToken = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'yourSecretKey', { expiresIn: '1h' });
    console.log('Login successful for user:', user);

    res.json({
      success: true,
      token: authToken,
      user: {
        _id: user._id.toString(),
        userId: user._id.toString(),
        username: user.username,
        phoneNumber: user.phoneNumber,
        email: user.email,
        profileImage: user.profileImage || null,
        address: user.address || {},  // Include address in response
        deviceToken: user.deviceToken || null, // Include device token in the response
      }
    });
  } catch (error) {
    console.error('Login failed:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

exports.allusers = async(req,res) =>{
  try {
    const users = await User.find(); // Fetch all users from the database
    res.status(200).json({
      message: 'Users retrieved successfully',
      users,
    });
  } catch (error) {
    console.error('Error retrieving users:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

exports.specificuser = async(req, res)=>{
  const { _id } = req.params; // Get the userId from the URL
   
  try {
    const user = await User.findById(_id); // Find user by their ObjectId
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'User retrieved successfully',
      user,
    });
  } catch (error) {
    console.error('Error retrieving user by ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

exports.Userupdateprofile = async(req, res)=>{
  const { phoneNumber, username, address } = req.body;
  console.log("body", req.body);

  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the address is a string and needs to be parsed
    let parsedAddress = user.address;
    if (address) {
      try {
        parsedAddress = typeof address === 'string' ? JSON.parse(address) : address;
      } catch (error) {
        return res.status(400).json({ message: 'Invalid address format' });
      }
    }
    // Prepare the update fields
    const updateFields = {
      username: username || user.username,
      address: parsedAddress,
      profileImage: req.file ? req.file.filename : user.profileImage,
    };
     
    const updatedUser = await User.findOneAndUpdate({ phoneNumber }, updateFields, { new: true });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User update failed' });
    }
   console.log("updateduser", updatedUser)
    res.json({
      message: 'Profile updated successfully',
      user: {
        username: updatedUser.username,
        profileImage: updatedUser.profileImage ? `${req.protocol}://${req.get('host')}/uploads/${updatedUser.profileImage}` : null,
        address: updatedUser.address,
      },
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

const otpExpiry = 5 * 60 * 1000;

exports.Userforgetpassword = async(req, res)=>{
  const { phoneNumber } = req.body;

  console.log('Received request to send OTP for password reset to:', phoneNumber);

  if (!phoneNumber) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  try {
    // Check if the phone number is registered
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ error: 'Phone number is not registered' });
    }

    // Generate OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    otpStore[phoneNumber] = { otp, expiry: Date.now() + otpExpiry }; // Store OTP and expiry
    console.log(`Generated OTP: ${otp}`);

    // Send OTP via SMS (replace with your SMS provider's API)
    const response = await axios.get(apiUrl, {
      params: {
        username: apiUsername,
        password: apiPassword,
        to: phoneNumber,
        from: senderId,
        message: `Dear user, ${otp} is your Verification Code for registration at unodigitech. Thankyou awgfinserv`,
        PEID: peid,
        templateid: templateId
      }
    });

    console.log('Response received from SMS provider:', response.data);

    if (response.data.length === 16 && /^[a-f0-9]+$/.test(response.data)) {
      console.log("OTP sent successfully. Reference ID:", response.data);
      res.json({ verificationId: phoneNumber });
    } else {
      console.error("Error from SMS provider:", response.data);
      res.status(500).json({ error: `Failed to send OTP. Response data: ${response.data}` });
    }
  } catch (error) {
    console.error('Error sending OTP:', error.message);
    res.status(500).json({ error: 'Failed to send OTP. Please try again later.' });
  }
}; 

exports.UserresetPassword = async(req, res)=>{
  const { verificationId, newPassword } = req.body;

  if (!verificationId || !newPassword) {
    return res.status(400).json({ error: 'Verification ID and new password are required' });
  }

  // Find the user by phone number
  const user = await User.findOne({ phoneNumber: verificationId });
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Update the password
  user.password = newPassword; // This will be hashed in the pre-save hook
  await user.save();

  res.json({ message: 'Password has been reset successfully' });
}

exports.AddAddress = async (req, res) => {
  try {
    const { phoneNumber, newAddress } = req.body;
    console.log('Received request to add address:', { phoneNumber, newAddress });

    if (!phoneNumber || !newAddress) {
      return res.status(400).json({ message: 'phoneNumber and newAddress are required.' });
    }

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // If it's the first address, set it as active
    if (user.address.length === 0) {
      newAddress.active = true;
    }

    user.address.push(newAddress);
    await user.save();

    return res.status(200).json({ message: 'Address added successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

exports.EditAddress = async (req, res) => {
  try {
    const { phoneNumber, addressId, updatedAddress } = req.body;

    if (!phoneNumber || !addressId || !updatedAddress) {
      return res.status(400).json({ message: 'phoneNumber, addressId, and updatedAddress are required.' });
    }

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const address = user.address.id(addressId);
    if (!address) {
      return res.status(404).json({ message: 'Address not found' });
    }

    // Update fields
    Object.assign(address, updatedAddress);

    await user.save();

    return res.status(200).json({ message: 'Address updated successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.DeleteAddress = async (req, res) => {
  try {
    const { phoneNumber, addressId } = req.body;

    if (!phoneNumber || !addressId) {
      return res.status(400).json({ message: 'phoneNumber and addressId are required.' });
    }

    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const addressToDelete = user.address.id(addressId);
    if (!addressToDelete) {
      return res.status(404).json({ message: 'Address not found' });
    }

    const wasActive = addressToDelete.active;

    // Remove the address subdocument
    user.address.pull(addressId);

    // Optional: If deleted address was active, activate another
    if (wasActive && user.address.length > 0) {
      user.address[0].active = true;
    }

    await user.save();

    return res.status(200).json({ message: 'Address deleted successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.EditActiveStatus = async (req, res) => {
  try {
    const { phoneNumber, addressId } = req.body;
     
    if (!phoneNumber || !addressId) {
      return res.status(400).json({ message: 'phoneNumber and addressId are required.' });
    }

    // Find the user
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find the address to activate
    const addressToActivate = user.address.id(addressId);
    if (!addressToActivate) {
      return res.status(404).json({ message: 'Address not found' });
    }

    // Deactivate all addresses
    user.address.forEach(addr => addr.active = false);

    // Activate the chosen address
    addressToActivate.active = true;

    // Save the user document
    await user.save();

    return res.status(200).json({ message: 'Address activated successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}