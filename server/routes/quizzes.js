const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST api/quizzes
// @desc    Create a quiz
// @access  Private
router.post('/', authMiddleware, quizController.createQuiz);

// @route   GET api/quizzes/group/:groupId
// @desc    Get quizzes for a group
// @access  Private
router.get('/group/:groupId', authMiddleware, quizController.getGroupQuizzes);

// @route   GET api/quizzes/:id
// @desc    Get quiz by ID
// @access  Private
router.get('/:id', authMiddleware, quizController.getQuizById);

// @route   POST api/quizzes/:id/score
// @desc    Submit quiz score
// @access  Private
router.post('/:id/score', authMiddleware, quizController.submitScore);

module.exports = router;
