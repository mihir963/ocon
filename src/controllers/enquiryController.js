import { validationResult } from 'express-validator';
import supabase from '../config/supabase.js';

export const createEnquiry = async (req, res, next) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { name, phone, product, message, city } = req.body;

        // Insert enquiry into Supabase
        const { data, error } = await supabase
            .from('enquiries')
            .insert([{
                name,
                phone,
                product,
                message,
                city,
                created_at: new Date().toISOString(),
                status: 'pending'
            }])
            .select();

        if (error) {
            console.error('Supabase error:', error);
            return res.status(500).json({
                success: false,
                message: 'Failed to save enquiry',
                error: error.message
            });
        }

        res.status(201).json({
            success: true,
            message: 'Enquiry submitted successfully. We will contact you within 24 hours.',
            data: data[0]
        });
    } catch (err) {
        next(err);
    }
};

export const getEnquiries = async (req, res, next) => {
    try {
        const { data, error } = await supabase
            .from('enquiries')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Supabase error:', error);
            return res.status(500).json({
                success: false,
                message: 'Failed to fetch enquiries',
                error: error.message
            });
        }

        res.status(200).json({
            success: true,
            count: data.length,
            data
        });
    } catch (err) {
        next(err);
    }
};

export const updateEnquiryStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const { data, error } = await supabase
            .from('enquiries')
            .update({ status })
            .eq('id', id)
            .select();

        if (error) {
            console.error('Supabase error:', error);
            return res.status(500).json({
                success: false,
                message: 'Failed to update enquiry',
                error: error.message
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enquiry status updated',
            data: data[0]
        });
    } catch (err) {
        next(err);
    }
};