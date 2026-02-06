const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth.middleware');

/**
 * @route   GET /api/users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get('/:id', authMiddleware, userController.getUserById);

/**
 * @route   GET /api/users
 * @desc    Get all users (for skill matching)
 * @access  Private
 */
router.get('/', authMiddleware, userController.getAllUsers);

/**
 * @route   PUT /api/users/:id
 * @desc    Update user profile
 * @access  Private
 */
router.put('/:id', authMiddleware, userController.updateUser);

/**
 * @route   POST /api/users/:id/skills
 * @desc    Add skills to user profile
 * @access  Private
 */
router.post('/:id/skills', authMiddleware, userController.addSkills);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete user account
 * @access  Private
 */
router.delete('/:id', authMiddleware, userController.deleteUser);

module.exports = router;
