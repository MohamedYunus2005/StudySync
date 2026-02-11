const express = require('express');
const router = express.Router();
const tutorController = require('../controllers/tutorController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST api/tutors
// @desc    Create/Update tutor profile
// @access  Private (should check role but keeping simple)
router.post('/', authMiddleware, tutorController.createProfile);

// @route   GET api/tutors
// @desc    Get all tutors
// @access  Private
router.get('/', authMiddleware, tutorController.getAllTutors);

// @route   POST api/tutors/book
// @desc    Book a tutor
// @access  Private
router.post('/book', authMiddleware, tutorController.bookTutor);

module.exports = router;
