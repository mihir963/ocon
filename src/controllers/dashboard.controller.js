import supabase from '../config/supabase.js';

export const getDashboardStats = async (req, res, next) => {
    try {
        // Extract Bearer token from Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });
        }

        const token = authHeader.slice(7); // Remove "Bearer " prefix

        // Verify token using Supabase Auth
        const { data: { user }, error: userError } = await supabase.auth.getUser(token);
        
        if (userError || !user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });
        }

        // Run all stats queries in parallel
        const [
            totalProductsResult,
            totalEnquiriesResult,
            newEnquiriesResult,
            enquiriesThisWeekResult,
            categoryStatsResult,
            recentEnquiriesResult
        ] = await Promise.all([
            // 1. Total active products
            supabase
                .from('products')
                .select('*', { count: 'exact', head: true })
                .eq('is_active', true),
            
            // 2. Total enquiries
            supabase
                .from('enquiries')
                .select('*', { count: 'exact', head: true }),
            
            // 3. New enquiries (status = 'NEW')
            supabase
                .from('enquiries')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'NEW'),
            
            // 4. Enquiries from last 7 days
            supabase
                .from('enquiries')
                .select('*', { count: 'exact', head: true })
                .gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
            
            // 5. Products by category (aggregated)
            supabase
                .from('products')
                .select('product_categories(category_name), is_active')
                .eq('is_active', true),
            
            // 6. Recent 5 enquiries with product details
            supabase
                .from('enquiries')
                .select(`
                    id,
                    full_name,
                    phone,
                    city,
                    status,
                    created_at,
                    products(product_name)
                `)
                .order('created_at', { ascending: false })
                .limit(5)
        ]);

        // Check for errors in any query
        if (totalProductsResult.error) throw totalProductsResult.error;
        if (totalEnquiriesResult.error) throw totalEnquiriesResult.error;
        if (newEnquiriesResult.error) throw newEnquiriesResult.error;
        if (enquiriesThisWeekResult.error) throw enquiriesThisWeekResult.error;
        if (categoryStatsResult.error) throw categoryStatsResult.error;
        if (recentEnquiriesResult.error) throw recentEnquiriesResult.error;

        // Process category stats
        const categoryMap = {};
        if (categoryStatsResult.data && Array.isArray(categoryStatsResult.data)) {
            categoryStatsResult.data.forEach(product => {
                if (product.product_categories) {
                    const categoryName = product.product_categories.category_name;
                    categoryMap[categoryName] = (categoryMap[categoryName] || 0) + 1;
                }
            });
        }

        const productsByCategory = Object.entries(categoryMap).map(([name, count]) => ({
            category: name,
            count
        }));

        // Format recent enquiries
        const recentEnquiries = (recentEnquiriesResult.data || []).map(enquiry => ({
            id: enquiry.id,
            full_name: enquiry.full_name,
            phone: enquiry.phone,
            city: enquiry.city,
            status: enquiry.status,
            created_at: enquiry.created_at,
            product_name: enquiry.products?.product_name || 'N/A'
        }));

        res.status(200).json({
            success: true,
            data: {
                totalProducts: totalProductsResult.count || 0,
                totalEnquiries: totalEnquiriesResult.count || 0,
                newEnquiries: newEnquiriesResult.count || 0,
                enquiriesThisWeek: enquiriesThisWeekResult.count || 0,
                productsByCategory,
                recentEnquiries,
                lastUpdated: new Date().toISOString()
            }
        });

    } catch (err) {
        console.error('Dashboard error:', err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};