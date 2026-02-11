const express = require('express');
const router = express.Router();
const groupController = require('../controllers/groupController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST api/groups
// @desc    Create a group
// @access  Private
router.post('/', authMiddleware, groupController.createGroup);

// @route   POST api/groups/join
// @desc    Join a group
// @access  Private
router.post('/join', authMiddleware, groupController.joinGroup);

// @route   GET api/groups
// @desc    Get user's groups
// @access  Private
router.get('/', authMiddleware, groupController.getUserGroups);

// @route   GET api/groups/:id
// @desc    Get group by ID
// @access  Private
router.get('/:id', authMiddleware, groupController.getGroupById);

module.exports = router;
