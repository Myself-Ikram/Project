const AdminStaff = require('../../models/AdminModels/AdminStaffModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your-jwt-secret'; // Replace with env var in production

// Generate JWT Token
// Generate JWT Token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'your_jwt_secret_key', {
        expiresIn: '98h',
    });
};

exports.registerStaff = async (req, res) => {
    const { name, email, password, role, state, city, mobile } = req.body;

    if (!['manager', 'auditor'].includes(role)) {
        return res.status(403).json({ message: 'Only auditor and manager roles are allowed' });
    }

    try {
        const existing = await AdminStaff.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: 'Staff already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const staff = await AdminStaff.create({
            name,
            email,
            password: hashedPassword,
            role,
            mobile,
            state,
            city
        });

        res.status(201).json({
            _id: staff._id,
            name: staff.name,
            email: staff.email,
            role: staff.role,
            state: staff.state,
            city: staff.city
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all staff (only auditor/manager)
exports.getAllStaff = async (req, res) => {
    try {
        const allStaff = await AdminStaff.find().select('-password').populate('state', 'name');
        res.status(200).json(allStaff);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get staff by ID
exports.getStaffById = async (req, res) => {
    try {
        const staff = await AdminStaff.findById(req.params.id).select('-password').populate('state', 'name');
        if (staff) {
            res.status(200).json(staff);
        } else {
            res.status(404).json({ message: 'Staff not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update staff
exports.updateStaff = async (req, res) => {
    const { name, email, password, role, state, city, mobile } = req.body;

    try {
        const staff = await AdminStaff.findById(req.params.id);
        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        if (role && !['manager', 'auditor'].includes(role)) {
            return res.status(403).json({ message: 'Invalid role' });
        }

        staff.name = name || staff.name;
        staff.email = email || staff.email;
        staff.role = role || staff.role;
        staff.state = state || staff.state;
        staff.city = city || staff.city;
        staff.mobile = mobile || staff.mobile
        if (password) {
            const salt = await bcrypt.genSalt(10);
            staff.password = await bcrypt.hash(password, salt);
        }

        const updated = await AdminStaff.save();

        res.status(200).json({
            _id: updated._id,
            name: updated.name,
            email: updated.email,
            role: updated.role,
            state: updated.state,
            city: updated.city,
            mobile: updated.mobile
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete staff
exports.deleteStaff = async (req, res) => {
    try {
        const deleted = await AdminStaff.findByIdAndDelete(req.params.id);
        if (deleted) {
            res.status(200).json({ message: 'Staff removed successfully' });
        } else {
            res.status(404).json({ message: 'Staff not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login staff (manager only)
exports.loginStaff = async (req, res) => {
    const { email, password, role } = req.body;
    console.log("Login attempt:", req.body);

    try {
        const staff = await AdminStaff.findOne({ email, role }); // Also match the role

        if (!staff) {
            return res.status(401).json({ message: 'Invalid email or role' });
        }

        const isPasswordValid = await bcrypt.compare(password, staff.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }

        res.status(200).json({
            _id: staff._id,
            name: staff.name,
            email: staff.email,
            role: staff.role,
            state: staff.state,
            city: staff.city,
            token: generateToken(staff._id, staff.role)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAuditors = async (req, res) => {
    try {
        const auditors = await AdminStaff.find({ role: 'auditor' })
            .populate('state', 'name') 
            .select('-password'); 

        res.status(200).json({
            success: true,
            count: auditors.length,
            data: auditors
        });
    } catch (error) {
        console.error('Error fetching auditors:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

exports.getAuditordetailswithToken = async (req, res) => {
    try {
        const userId = req.user.id; // From decoded JWT
        const staff = await AdminStaff.findById(userId).select('-password'); // Exclude password

        if (!staff) {
            return res.status(404).json({ message: 'Staff not found' });
        }

        res.json(staff);
    } catch (error) {
        console.error('Error fetching staff details:', error);
        res.status(500).json({ message: 'Server error' });
    }
};