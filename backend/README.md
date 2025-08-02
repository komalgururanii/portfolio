# Portfolio Backend API

Express.js backend for the portfolio website with MongoDB database and JWT authentication.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Cloudinary Configuration (optional)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL
CLIENT_URL=http://localhost:3000
```

### Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

## 📚 API Endpoints

### Health Check

- `GET /api/health` - Server health check

### Authentication

- `POST /api/auth/register` - Register admin user
- `POST /api/auth/login` - Login admin
- `GET /api/auth/me` - Get current admin profile

### Projects

- `GET /api/projects` - Get all projects (with optional filters)
- `GET /api/projects/:id` - Get specific project
- `POST /api/projects` - Create new project (auth required)
- `PUT /api/projects/:id` - Update project (auth required)
- `DELETE /api/projects/:id` - Delete project (auth required)

### Testimonials

- `GET /api/testimonials` - Get approved testimonials
- `GET /api/testimonials/admin` - Get all testimonials (auth required)
- `POST /api/testimonials` - Submit new testimonial
- `PUT /api/testimonials/:id/approve` - Approve testimonial (auth required)
- `PUT /api/testimonials/:id/feature` - Toggle featured status (auth required)
- `DELETE /api/testimonials/:id` - Delete testimonial (auth required)

### Contact

- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (auth required)
- `PUT /api/contact/:id/read` - Mark message as read (auth required)
- `DELETE /api/contact/:id` - Delete message (auth required)

### Skills

- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create new skill (auth required)
- `PUT /api/skills/:id` - Update skill (auth required)
- `DELETE /api/skills/:id` - Delete skill (auth required)

## 🗄️ Database Models

### Admin

```javascript
{
  username: String (required, unique)
  email: String (required, unique)
  password: String (required, hashed)
  role: String (default: 'admin')
  createdAt: Date
  updatedAt: Date
}
```

### Project

```javascript
{
  title: String (required)
  description: String (required)
  shortDescription: String (required, max: 150)
  technologies: [String] (required)
  image: String (required)
  githubUrl: String (required)
  liveUrl: String (optional)
  featured: Boolean (default: false)
  category: String (enum)
  status: String (enum)
  order: Number (default: 0)
  createdAt: Date
  updatedAt: Date
}
```

### Testimonial

```javascript
{
  name: String (required)
  email: String (required)
  position: String
  company: String
  message: String (required, max: 500)
  rating: Number (1-5, default: 5)
  photo: String
  video: String
  approved: Boolean (default: false)
  featured: Boolean (default: false)
  createdAt: Date
  updatedAt: Date
}
```

### Contact

```javascript
{
  name: String (required)
  email: String (required)
  subject: String
  message: String (required)
  read: Boolean (default: false)
  replied: Boolean (default: false)
  createdAt: Date
  updatedAt: Date
}
```

### Skill

```javascript
{
  name: String (required)
  category: String (required, enum)
  proficiency: Number (1-100, required)
  icon: String (required)
  color: String (default: '#3B82F6')
  order: Number (default: 0)
  featured: Boolean (default: false)
  createdAt: Date
  updatedAt: Date
}
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Prevents abuse
- **Input Validation**: Server-side validation
- **Password Hashing**: Bcrypt encryption
- **JWT**: Secure token-based auth

## 📧 Email Configuration

To enable email notifications for contact forms:

1. **Gmail Setup**:

   - Enable 2-factor authentication
   - Generate an app password
   - Use app password in `EMAIL_PASS`

2. **Other Providers**:
   - Update `EMAIL_HOST` and `EMAIL_PORT`
   - Provide credentials in environment variables

## 🚀 Deployment

### Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Render

1. Connect GitHub repository
2. Set environment variables
3. Deploy

### Environment Variables for Production

Make sure to set all required environment variables in your hosting platform.

## 🔧 Development

### Adding New Routes

1. Create route file in `/routes`
2. Add route logic with proper validation
3. Include in `server.js`

### Adding New Models

1. Create model file in `/models`
2. Define schema with proper validation
3. Export model

### Middleware

Custom middleware is located in `/middleware` directory.

## 📝 API Testing

Use tools like Postman or Insomnia to test the API endpoints. Import the following collection:

```json
{
  "info": {
    "name": "Portfolio API",
    "description": "API endpoints for portfolio website"
  },
  "requests": [
    {
      "name": "Health Check",
      "method": "GET",
      "url": "{{baseUrl}}/api/health"
    }
  ]
}
```

## 🐛 Debugging

Enable debug mode by setting:

```env
NODE_ENV=development
```

This will provide detailed error messages and stack traces.

## 📚 Dependencies

### Production

- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT implementation
- `cors` - CORS middleware
- `helmet` - Security headers
- `express-validator` - Input validation
- `nodemailer` - Email sending
- `dotenv` - Environment variables

### Development

- `nodemon` - Development server

## 🤝 Contributing

1. Follow existing code style
2. Add appropriate validation
3. Include error handling
4. Update documentation
5. Test thoroughly

---

For more information, see the main [README.md](../README.md) file.
