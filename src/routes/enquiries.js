import express from 'express';
import { body } from 'express-validator';
import {
    createEnquiry,
    getEnquiries,
    updateEnquiryStatus
} from '../controllers/enquiryController.js';

const router = express.Router();

// POST /api/enquiries - Submit new enquiry
router.post(
    '/',
    [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('phone').trim().notEmpty().withMessage('Phone is required')
            .matches(/^\+?\d{10,}$/).withMessage('Valid phone number required'),
        body('product').trim().notEmpty().withMessage('Product is required'),
        body('message').trim().optional(),
        body('city').trim().notEmpty().withMessage('City/Village is required')
    ],
    createEnquiry
);

// GET /api/enquiries - Get all enquiries (admin only)
router.get('/', getEnquiries);

// PUT /api/enquiries/:id - Update enquiry status (admin only)
router.put('/:id', 
    [
        body('status')
            .isIn(['pending', 'contacted', 'completed', 'rejected'])
            .withMessage('Invalid status')
    ],
    updateEnquiryStatus
);

export default router;