const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProfileSchema = new Schema({
  cvUrl: { type: String },
  education: [{ type: String }],
  experience: [{ type: String }],
  skills: [{ type: String }],
  location: { type: String },
  bio: { type: String }
}, { _id: false });

const UserSchema = new Schema({
  role: {
    type: String,
    enum: ['candidate', 'recruiter'],
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  profile: {
    type: ProfileSchema,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;
