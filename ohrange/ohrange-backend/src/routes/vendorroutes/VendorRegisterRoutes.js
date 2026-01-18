const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();
const { VendorRegister, VendorLogin, VendorApprove, getAllVendors, GetSpecificVendor, EditVendor } = require('../../controllers/vendorcontrollers/VendorRegisterController');

app.use(
    '/uploads/pancardimages',
    express.static(path.join(__dirname, '..', 'uploads', 'pancardimages'))
  );
  console.log(path.join(__dirname, 'uploads', 'pancardimages'));

// Ensure upload directory exists
const uploadDir = path.join(__dirname,'..', 'uploads', 'pancardimages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const cleanName = file.originalname
        .replace(/\s+/g, '-')        
        .replace(/[()]/g, '')       
        .toLowerCase();
      cb(null, Date.now() + '-' + cleanName);
    }
  });
  
const uploadPanCard = multer({ storage });

// Auth routes
router.post('/login',VendorLogin );
router.post('/register', uploadPanCard.single('panCardImage'), VendorRegister);
router.patch('/approve/:vendorId',VendorApprove );
router.get('/allvendors', getAllVendors); // Assuming you have a method to get all vendors
router.get('/:vendorId', GetSpecificVendor);
router.patch('/:vendorId', EditVendor)
module.exports = router;
