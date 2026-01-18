const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require('../../models/AdminModels/AdminRegisterModel'); // Import Admin model

// Generate JWT Token
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'your_jwt_secret_key', {
        expiresIn: '98h',
    });
};

exports.registerAdmin = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const adminExists = await Admin.findOne({ email });
        if (adminExists) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = await Admin.create({
            name,
            email,
            password: hashedPassword,
        });

        if (newAdmin) {
            res.status(201).json({
                _id: newAdmin._id,
                name: newAdmin.name,
                email: newAdmin.email,
                token: generateToken(newAdmin._id, 'admin'),  // pass role here
            });
        } else {
            res.status(400).json({ message: 'Invalid admin data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login existing admin
exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin && (await bcrypt.compare(password, existingAdmin.password))) {
            res.json({
                _id: existingAdmin._id,
                name: existingAdmin.name,
                email: existingAdmin.email,
                role: existingAdmin.role,
                token: generateToken(existingAdmin._id, 'admin'),  // already correct
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllAdmins = async (req, res) => {
    try {
        const allStaff = await Admin.find({ role: { $ne: 'superadmin' } }).select('-password');
        res.status(200).json(allStaff);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAdminById = async (req, res) => {
    try {
        const staff = await Admin.findById(req.params.id).select('-password');
        if (staff) {
            res.status(200).json(staff);
        } else {
            res.status(404).json({ message: 'Admin member not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateAdmin = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const staff = await Admin.findById(req.params.id);
        if (staff) {
            staff.name = name || staff.name;
            staff.email = email || staff.email;
            staff.role = role || staff.role;
            if (password) {
                const salt = await bcrypt.genSalt(10);
                staff.password = await bcrypt.hash(password, salt);
            }
            const updatedStaff = await staff.save();
            res.status(200).json({
                _id: updatedStaff._id,
                name: updatedStaff.name,
                email: updatedStaff.email,
                role: updatedStaff.role,
            });
        } else {
            res.status(404).json({ message: 'Admin member not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteAdmin = async (req, res) => {
    try {
        const staff = await Admin.findByIdAndDelete(req.params.id);
        if (staff) {
            res.status(200).json({ message: 'Admin member removed successfully' });
        } else {
            res.status(404).json({ message: 'Admin member not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};