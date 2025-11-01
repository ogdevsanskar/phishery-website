# Phishery Backend API

Backend API server for the Phishery educational phishing-awareness website.

## Features

- ✅ **Content Management API** - Serve dynamic content for homepage and learning pages
- ✅ **Analysis API** - Phishing detection endpoints (text, URL, email analysis)
- ✅ **Authentication** - JWT-based auth with bcrypt password hashing
- ✅ **Admin Dashboard** - Content management and analytics
- ✅ **Security** - Helmet, CORS, rate limiting
- ✅ **File Upload** - Secure file upload with validation

## Tech Stack

- **Node.js** + **Express.js**
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Multer** for file uploads
- **Helmet** for security headers
- **CORS** enabled
- **Rate Limiting** protection

## Setup

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Run Server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Content API
- `GET /api/content/home` - Homepage content
- `GET /api/content/learn` - Learning page content
- `GET /api/content/stats` - System statistics

### Analysis API
- `POST /api/analysis/text` - Analyze text for phishing
- `POST /api/analysis/url` - Analyze URL for phishing
- `POST /api/analysis/email` - Analyze email for phishing
- `POST /api/analysis/batch` - Batch analysis
- `GET /api/analysis/stats` - Analysis statistics

### Authentication API
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/verify` - Verify JWT token

### Admin API (requires authentication)
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/articles` - List articles
- `POST /api/admin/articles` - Create article
- `PUT /api/admin/articles/:id` - Update article
- `DELETE /api/admin/articles/:id` - Delete article
- `POST /api/admin/upload` - Upload file
- `GET /api/admin/users/progress` - User progress stats

## Security

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - 100 requests per 15 minutes
- **JWT** - Token-based authentication
- **File Upload Validation** - Size and type restrictions

## Default Credentials

For testing purposes:
- **Email:** admin@phishery.ai
- **Password:** admin123

⚠️ **Change these in production!**

## Development

```bash
# Install dependencies
npm install

# Run in dev mode with auto-reload
npm run dev

# Run tests
npm test
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Configure production database URLs
3. Set strong JWT_SECRET
4. Enable HTTPS
5. Configure reverse proxy (NGINX)
6. Set up monitoring (PM2, Prometheus)

## License

MIT
