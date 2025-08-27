const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const RecruiterStatsSchema = new Schema({
  recruiterId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  averageTimeToHire: {
    type: Number,
    default: 0
  },
  conversionRate: {
    type: Number,
    default: 0
  },
  totalOffersPosted: {
    type: Number,
    default: 0
  },
  totalApplicationsReceived: {
    type: Number,
    default: 0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const RecruiterStats = mongoose.model('RecruiterStats', RecruiterStatsSchema);
module.exports = RecruiterStats;
