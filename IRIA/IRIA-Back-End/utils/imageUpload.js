const multer = require('multer');
const fs = require('fs');
const path = require('path');

const createUploadMiddleware = (folderName) => {
  const dir = path.join(process.cwd(), 'uploads', folderName);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, filename);
    }
  });

  return multer({ 
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }
  });
};

const deleteFile = (relativeFilePath) => {
  const filePath = path.join(process.cwd(), relativeFilePath);
  console.log(`Trying to delete file: ${filePath}`);

  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log(`Deleted file successfully: ${filePath}`);
    } catch (err) {
      console.error(`Failed to delete file: ${filePath}`, err);
    }
  } else {
    console.log(`File not found, skipping delete: ${filePath}`);
  }
};

module.exports = { createUploadMiddleware, deleteFile };
