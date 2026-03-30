# Somnath Polymers API Backend

A Node.js + Express backend API for Somnath Polymers — a HDPE and sprinkler pipe manufacturer in Gujarat.

## Features

- ✅ Express.js with ES Modules
- ✅ Supabase database integration
- ✅ Request validation with express-validator
- ✅ Security headers with Helmet
- ✅ Request logging with Morgan
- ✅ CORS enabled for frontend
- ✅ Error handling & 404 routes
- ✅ Enquiry management (create, read, update status)
- ✅ Admin dashboard with stats

## Installation

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Copy `.env.example` to `.env` and update with your values:
```bash
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
NODE_ENV=development
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_supabase_service_key
FRONTEND_URL=http://localhost:3000
```

### 3. Create Supabase tables
In your Supabase dashboard, create an `enquiries` table with columns:
- `id` (UUID, primary key)
- `name` (text)
- `phone` (text)
- `product` (text)
- `message` (text, nullable)
- `city` (text)
- `status` (text, default: 'pending')
- `created_at` (timestamp)

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

Server starts on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
Response: { status: "ok", project: "Somnath Polymers API" }
```

### Enquiries

#### Create Enquiry (Public)
```
POST /api/enquiries
Body: {
  "name": "Farmer Name",
  "phone": "+919714053652",
  "city": "Junagadh",
  "product": "HDPE Pipe",
  "message": "Interested in bulk order"
}
Response: { success: true, data: {...} }
```

#### Get All Enquiries (Admin)
```
GET /api/enquiries
Response: { success: true, count: 10, data: [...] }
```

#### Update Enquiry Status (Admin)
```
PUT /api/enquiries/:id
Body: { "status": "contacted" }
Valid statuses: pending, contacted, completed, rejected
Response: { success: true, data: {...} }
```

### Admin Dashboard

#### Get Dashboard Stats
```
GET /api/admin/dashboard
Response: {
  success: true,
  dashboard: {
    totalEnquiries: 45,
    pendingEnquiries: 12,
    recentEnquiries: [...],
    lastUpdated: "2026-03-30T10:30:00Z"
  }
}
```

## Project Structure

```
somnath_website/
├── app.js                          # Main Express app
├── package.json
├── .env.example                    # Environment template
├── src/
│   ├── config/
│   │   └── supabase.js             # Supabase client setup
│   ├── controllers/
│   │   └── enquiryController.js    # Enquiry logic
│   └── routes/
│       ├── enquiries.js            # Enquiry endpoints
│       └── admin.js                # Admin endpoints
└── public/                         # Frontend (HTML/CSS/JS)
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| SUPABASE_URL | Supabase project URL | https://xxx.supabase.co |
| SUPABASE_SERVICE_KEY | Service role key | sb_secret_xxx |
| FRONTEND_URL | Frontend domain | http://localhost:3000 |

## Middleware Stack

1. **Helmet** - Security headers
2. **Morgan** - Request logging
3. **CORS** - Cross-origin requests
4. **JSON Parser** - Parse JSON body

## Error Handling

All errors are caught by the global error handler and return:
```json
{
  "success": false,
  "error": {
    "status": 500,
    "message": "Error message",
    "stack": "..." // Only in development
  }
}
```

## Next Steps

1. Update contact form in frontend to POST to `/api/enquiries`
2. Create admin dashboard to display enquiries from `/api/admin/dashboard`
3. Add authentication middleware for admin routes (JWT recommended)
4. Add rate limiting to prevent spam
5. Add email notifications on new enquiry

## Support

For issues or questions, contact: info@somnathpolymers.com