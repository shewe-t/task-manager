const express = require('express');
const { body } = require('express-validator');
const taskController = require('../controllers/taskController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation rules
const taskValidation = [
  body('title').trim().notEmpty().withMessage('Task title is required')
    .isLength({ max: 100 }).withMessage('Title must not exceed 100 characters'),
  body('description').optional().isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters'),
  body('priority').optional().isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),
  body('status').optional().isIn(['pending', 'in-progress', 'completed'])
    .withMessage('Status must be pending, in-progress, or completed'),
  body('dueDate').optional().isISO8601().withMessage('Due date must be a valid date')
];

// All routes require authentication
router.use(auth);

// Routes
router.get('/', taskController.getAllTasks);
router.get('/stats', taskController.getStats);
router.get('/:id', taskController.getTask);
router.post('/', taskValidation, taskController.createTask);
router.put('/:id', taskValidation, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
