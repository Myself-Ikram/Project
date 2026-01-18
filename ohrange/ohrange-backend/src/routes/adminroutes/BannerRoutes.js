const express = require('express');

const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const { CreateBanner1, getBanner1, editBanner1 } = require('../../controllers/admincontrollers/BannersController');
const verifyAdminToken = require('../../middlewares/adminauth');
const app = express();
app.use(cors());

app.use(
    '/uploads/bannerimages',
    express.static(path.join(__dirname, '..', 'uploads', 'bannerimages'))
  );
  console.log(path.join(__dirname, 'uploads', 'bannerimages'));

// Ensure upload directory exists
const uploadDir = path.join(__dirname,'..', 'uploads', 'bannerimages');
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
        .replace(/\s+/g, '-')        // Replace spaces with dashes
        .replace(/[()]/g, '')        // Remove parentheses
        .toLowerCase();
      cb(null, Date.now() + '-' + cleanName);
    }
  });
  
const upload = multer({ storage });

// Routes
router.post('/',verifyAdminToken, upload.array('image'), CreateBanner1);
router.get('/', getBanner1);
router.put('/:id', verifyAdminToken,upload.array('image'), editBanner1);

module.exports = router;
