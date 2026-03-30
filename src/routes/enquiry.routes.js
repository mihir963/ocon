import express from 'express';
import { body, validationResult } from 'express-validator';
import { submitEnquiry } from '../controllers/enquiry.controller.js';

const router = express.Router();

// Custom phone validator to handle multiple formats
const validateIndianPhone = (phone) => {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // Check if it's a valid 10-digit or 12-digit (with 91 prefix) Indian mobile
    if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
        return true;
    }
    if (cleaned.length === 12 && cleaned.startsWith('91') && /^91[6-9]/.test(cleaned)) {
        return true;
    }
    return false;
};

// POST / - Submit new enquiry from the contact form
router.post(
    '/',
    [
        body('fullName')
            .trim()
            .notEmpty()
            .withMessage('Full name is required')
            .isLength({ min: 2 })
            .withMessage('Full name must be at least 2 characters'),
        
        body('phone')
            .trim()
            .notEmpty()
            .withMessage('Phone number is required')
            .custom(validateIndianPhone)
            .withMessage('Phone must be a valid Indian mobile number (10 or 12 digits)'),
        
        body('city')
            .optional()
            .trim(),
        
        body('productId')
            .optional()
            .trim(),
        
        body('message')
            .optional()
            .trim()
    ],
    submitEnquiry
);

export default router;