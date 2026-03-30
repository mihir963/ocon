import express from 'express';
import { getDashboardStats } from '../controllers/dashboard.controller.js';

const router = express.Router();

// GET / - Get dashboard stats (requires Bearer token authentication)
router.get('/', getDashboardStats);

export default router;