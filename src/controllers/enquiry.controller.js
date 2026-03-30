import { validationResult } from 'express-validator';
import supabase from '../config/supabase.js';

export const submitEnquiry = async (req, res, next) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log('Validation errors:', errors.array());
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { fullName, phone, city, productId, message } = req.body;

        console.log('Submitting enquiry:', { fullName, phone, city, productId });

        // Insert enquiry into Supabase "enquiries" table
        const { data, error } = await supabase
            .from('enquiries')
            .insert([{
                full_name: fullName,
                phone,
                city: city || null,
                product_id: productId || null,
                message: message || null,
                status: 'NEW',
                created_at: new Date().toISOString()
            }])
            .select();

        if (error) {
            console.error('Supabase error:', error);
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }

        console.log('Enquiry submitted successfully:', data[0]);

        res.status(201).json({
            success: true,
            message: "Enquiry submitted. We'll contact you within 24 hours.",
            data: data[0]
        });

    } catch (err) {
        console.error('Server error:', err);
        next(err);
    }
};