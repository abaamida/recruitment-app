const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FileSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User' // Assumes there's a User model
  },
  type: {
    type: String,
    enum: ['cv', 'cover_letter'],
    required: true
  },
  fileName: {
    type: String,
    default: ''
  },
  fileUrl: {
    type: String,
    default: ''
  },
   filePath: { 
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

const File = mongoose.model('File', FileSchema);
module.exports = File;
