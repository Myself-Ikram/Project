const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const {
  DeliverysendOtp,
  DeliveryregisterDetails,
  DeliveryregisterverifyOtp,
} = require('../../controllers/deliverycontrollers/deliveryregistercontroller');

// Setup
const app = express();
app.use(cors());

// ✅ Define root-level upload directory
const uploadDir = path.join(__dirname, '..', '..', '..', 'uploads', 'deliveryuser'); // root/uploads/deliveryuser

// ✅ Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const cleanName = file.originalname
      .replace(/\s+/g, '-')        // Replace spaces with dashes
      .replace(/[()]/g, '')        // Remove parentheses
      .toLowerCase();
    cb(null, Date.now() + '-' + cleanName);
  }
});

const upload = multer({ storage });

// ✅ Routes
router.post('/send/otp', DeliverysendOtp);
router.post('/verify/otp', DeliveryregisterverifyOtp);

// ✅ Upload Route with file fields
router.post(
  '/details',
  upload.fields([
    { name: 'aadhar', maxCount: 1 },
    { name: 'profilePic', maxCount: 1 },
    { name: 'license', maxCount: 1 }
  ]),
  DeliveryregisterDetails
);

module.exports = router;
