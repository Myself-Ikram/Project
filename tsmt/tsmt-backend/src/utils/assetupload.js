// middleware/assetUpload.js
const multer = require('multer');
const fs = require('fs');
const path = require('path');

// ✅ Acceptable audit fields for Asset
const allowedFields = [
  'serialNoimage',
  'DamageImage',
  'AssetImage'
];

// ✅ Configure storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const fieldName = file.fieldname;

    if (!allowedFields.includes(fieldName)) {
      return cb(new Error('Invalid audit field for upload'));
    }

    const uploadPath = path.join(__dirname, `../uploads/${fieldName}`);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const assetUpload = multer({ storage });

module.exports = assetUpload;
