const express = require('express');
const router = express.Router();
const fileController = require('../controllers/fileController');
const multer = require('multer');
const fs = require('fs');

// 📁 Ensure Uploads Directory
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// 🎯 Multer Setup
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// 📌 Routes
router.post('/files/upload', upload.single('file'), fileController.uploadFile);
router.get('/files/:id', fileController.getFileById);
router.get('/files/download/:id', fileController.downloadFile);
router.delete('/files/:id', fileController.deleteFileById);

module.exports = router;
