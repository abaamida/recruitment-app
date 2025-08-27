const Application = require('../models/Application');
const File = require('../models/File');

// 📨 Submit a new application
exports.submitApplication = async (req, res) => {
  try {
    const { offerId, applicantId, cvFileId, coverLetterFileId, status, matchingScore } = req.body;

    const newApplication = new Application({
      offerId,
      applicantId,
      cvFileId,
      coverLetterFileId: coverLetterFileId || null,
      status: status || 'pending',
      matchingScore: matchingScore || null,
      appliedAt: new Date()
    });

    const savedApplication = await newApplication.save();
    res.status(201).json(savedApplication);
  } catch (error) {
    res.status(400).json({ message: "Error submitting application", error: error.message });
  }
};

// 📦 Get all applications
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().populate('applicantId offerId cvFileId coverLetterFileId');
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications", error: error.message });
  }
};

// 🔍 Get single application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('applicantId offerId cvFileId coverLetterFileId');
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ message: "Error fetching application", error: error.message });
  }
};
