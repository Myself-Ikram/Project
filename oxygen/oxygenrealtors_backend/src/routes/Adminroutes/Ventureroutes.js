const express = require('express');
const {
  PostVentures,
  GetAllVentures,
  GetVentureById,
  UpdateVenture,
  SoftDeleteVenture
} = require('../../controllers/Admincontrollers/VenturesContoller');
const {
  AddGalleryImages,
  GetGalleryImages,
  DeleteGalleryImage
} = require('../../controllers/Admincontrollers/VentureImagesController');

const app = express();
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');


app.use(
  '/uploads/ventureimages',
  express.static(path.join(__dirname, 'src', 'uploads', 'ventureimages'))
);

// Upload dir setup
const uploadDir = path.join(__dirname, '..', '..', 'uploads', 'ventureimages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const cleanName = file.originalname
      .replace(/\s+/g, '-')        // Replace spaces with dashes
      .replace(/[()]/g, '')        // Remove parentheses
      .toLowerCase();
    cb(null, Date.now() + '-' + cleanName);
  }
});
const uploadventures = multer({ storage });

// Gallery
const uploadGallery = multer({
  storage,
  limits: { files: 5 }, // Limit to 5 images
});



// Routes
router.post('/', uploadventures.single('image'), PostVentures);
router.get('/', GetAllVentures);
router.get('/:id', GetVentureById);
router.patch('/:id', uploadventures.single('image'), UpdateVenture);
router.delete('/:id', SoftDeleteVenture);
router.post('/gallery/:id', uploadGallery.array('images', 5), AddGalleryImages);
router.get('/gallery/:id', GetGalleryImages);
router.delete('/gallery/:id/:imageName', DeleteGalleryImage);



module.exports = router;
