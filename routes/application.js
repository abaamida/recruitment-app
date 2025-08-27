const express = require('express');
const router = express.Router();
const {submitApplication,getApplications,getApplicationById} = require('../controllers/applicationController');

// 📨 Submit a new application
router.post('/applications', submitApplication);

// 📦 Get all applications
router.get('/applications', getApplications);

// 🔍 Get one application by ID
router.get('/applications/:id', getApplicationById);

module.exports = router;
