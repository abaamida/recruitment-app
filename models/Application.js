const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CommentSchema = new Schema({
  authorId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  text: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

const ApplicationSchema = new Schema({
  offerId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'JobOffer'
  },
  applicantId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  cvFileId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'File'
  },
  coverLetterFileId: {
    type: Schema.Types.ObjectId,
    ref: 'File',
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'interviewed', 'rejected', 'hired'],
    default: 'pending'
  },
  comments: {
    type: [CommentSchema],
    default: []
  },
  matchingScore: {
    type: Number,
    default: null
  },
  appliedAt: {
    type: Date,
    default: Date.now
  }
});

const Application = mongoose.model('Application', ApplicationSchema);
module.exports = Application;
