const express = require('express');
const { body } = require('express-validator');
const {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
  getInquiryStats,
} = require('../controllers/inquiryController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public — submit an inquiry
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
  ],
  createInquiry
);

// Protected — admin routes
router.get('/', protect, getInquiries);
router.get('/stats', protect, getInquiryStats);
router.patch('/:id/status', protect, updateInquiryStatus);
router.delete('/:id', protect, deleteInquiry);

module.exports = router;
