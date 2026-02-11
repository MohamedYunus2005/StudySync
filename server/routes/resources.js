const express = require('express');
const router = express.Router();
const resourceController = require('../controllers/resourceController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST api/resources
// @desc    Add a resource
// @access  Private
router.post('/', authMiddleware, resourceController.addResource);

// @route   GET api/resources/:groupId
// @desc    Get resources for a group
// @access  Private
router.get('/:groupId', authMiddleware, resourceController.getGroupResources);

module.exports = router;
