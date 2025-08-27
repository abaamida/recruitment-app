const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AICVProfileSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  cvFileId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'File'
  },
  extracted: {
    name: {
      type: String,
      default: ''
    },
    skills: {
      type: [String],
      default: []
    },
    education: {
      type: [String],
      default: []
    },
    experience: {
      type: [String],
      default: []
    },
    languages: {
      type: [String],
      default: []
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const AICVProfile = mongoose.model('AICVProfile', AICVProfileSchema);
module.exports = AICVProfile;
