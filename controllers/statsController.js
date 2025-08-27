const RecruiterStats = require('../models/RecruiterStats');

// 📊 Platform-wide stats
exports.getPlatformStats = async (req, res) => {
  try {
    const stats = await RecruiterStats.aggregate([
      {
        $group: {
          _id: null,
          avgTimeToHire: { $avg: "$averageTimeToHire" },
          avgConversionRate: { $avg: "$conversionRate" },
          totalOffers: { $sum: "$totalOffersPosted" },
          totalApplications: { $sum: "$totalApplicationsReceived" }
        }
      }
    ]);

    if (!stats.length) return res.status(404).json({ message: 'No stats available' });

    res.status(200).json(stats[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching platform stats', error: error.message });
  }
};

// 👤 Recruiter-specific stats
exports.getUserStats = async (req, res) => {
  try {
    const recruiterId = req.params.recruiterId;

    const stats = await RecruiterStats.findOne({ recruiterId });
    if (!stats) return res.status(404).json({ message: 'Stats not found for this recruiter' });

    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user stats', error: error.message });
  }
};
