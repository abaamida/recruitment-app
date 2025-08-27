const File = require('../models/File');
const fs = require('fs');

// 📤 Upload
exports.uploadFile = async (req, res) => {
  try {
    const file = new File({
      userId: req.body.userId,
      type: req.body.type || 'cv',
      fileName: req.file.originalname,
      filePath: req.file.path
    });

    const savedFile = await file.save();
    res.status(201).json(savedFile);
  } catch (error) {
    res.status(500).json({ message: 'File upload failed', error: error.message });
  }
};

// 📥 Fetch by ID
exports.getFileById = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });

    res.status(200).json(file);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving file', error: error.message });
  }
};

// ❌ Delete File
exports.deleteFileById = async (req, res) => {
  try {
    const file = await File.findByIdAndDelete(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });

    fs.unlink(file.filePath, (err) => {
      if (err) console.error('Error deleting physical file:', err);
    });

    res.status(200).json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting file', error: error.message });
  }
};

// 📦 Download
exports.downloadFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: 'File not found' });

    res.download(file.fileUrl);
  } catch (error) {
    res.status(500).json({ message: 'Error downloading file', error: error.message });
  }
};
