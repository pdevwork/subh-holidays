const express = require('express');
const { body } = require('express-validator');
const {
  getPackages,
  getAllPackagesAdmin,
  getPackage,
  createPackage,
  updatePackage,
  deletePackage,
  togglePackage,
} = require('../controllers/packageController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules for create/update
const packageValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('destination').trim().notEmpty().withMessage('Destination is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('duration').trim().notEmpty().withMessage('Duration is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('category')
    .isIn(['domestic', 'international'])
    .withMessage('Category must be domestic or international'),
];

// Public routes
router.get('/', getPackages);
router.get('/admin/all', protect, getAllPackagesAdmin);
router.get('/:identifier', getPackage);

// Protected routes (agent/admin)
router.post('/', protect, packageValidation, createPackage);
router.put('/:id', protect, packageValidation, updatePackage);
router.delete('/:id', protect, deletePackage);
router.patch('/:id/toggle', protect, togglePackage);

module.exports = router;
