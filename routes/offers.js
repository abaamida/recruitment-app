const express = require('express');
const router = express.Router();
const offerController = require('../controllers/offerController');
const {createOffer,getAllOffers,getOfferById,updateOffer,deleteOffer} = require('../controllers/offerController');

// 📮 Create a new offer
router.post('/', createOffer);

// 📥 Get all offers
router.get('/', getAllOffers);

// 🔍 Get offer by ID
router.get('/:id', getOfferById);

// ✏️ Update offer
router.put('/:id', updateOffer);

// 🗑️ Delete offer
router.delete('/:id', deleteOffer);

module.exports = router