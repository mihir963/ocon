import express from 'express';
import supabase from '../config/supabase.js';

const router = express.Router();

// GET /api/admin/dashboard - Get dashboard stats
router.get('/dashboard', async (req, res, next) => {
    try {
        // Get total enquiries count
        const { count: totalEnquiries, error: countError } = await supabase
            .from('enquiries')
            .select('*', { count: 'exact', head: true });

        if (countError) throw countError;

        // Get pending enquiries count
        const { count: pendingCount, error: pendingError } = await supabase
            .from('enquiries')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'pending');

        if (pendingError) throw pendingError;

        // Get recent enquiries
        const { data: recentEnquiries, error: recentError } = await supabase
            .from('enquiries')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(5);

        if (recentError) throw recentError;

        res.status(200).json({
            success: true,
            dashboard: {
                totalEnquiries: totalEnquiries || 0,
                pendingEnquiries: pendingCount || 0,
                recentEnquiries: recentEnquiries || [],
                lastUpdated: new Date().toISOString()
            }
        });
    } catch (err) {
        next(err);
    }
});

export default router;