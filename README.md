# 🚀 Modern Developer Portfolio - MERN Stack

A fully functional and visually appealing developer portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Features a clean, modern, responsive design with smooth animations and optimized performance.

![Portfolio Preview](preview.png)

## ✨ Features

### 🎨 Frontend Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Mobile-first approach, works on all devices
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Framer Motion animations and transitions
- **Interactive Components**: Hover effects, loading states, and micro-interactions
- **SEO Optimized**: Meta tags, semantic HTML, and optimized performance

### 🏠 Portfolio Sections

- **Hero Section**: Engaging introduction with animated background
- **About Me**: Bio, profile picture, downloadable CV, and contact info
- **Skills**: Animated progress bars and categorized skill display
- **Projects**: Dynamic project showcase with filtering and search
- **Testimonials**: Client testimonials with rating system
- **Contact**: Contact form with email integration

### 🔒 Admin Panel

- **JWT Authentication**: Secure admin login system
- **Dashboard**: Overview of portfolio statistics and recent activity
- **Project Management**: Add, edit, delete, and feature projects
- **Testimonial Management**: Review, approve, and manage testimonials
- **Contact Management**: View and manage contact form submissions
- **Skills Management**: Add and organize technical skills

### 🛠️ Technical Features

- **RESTful API**: Well-structured Express.js backend
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication system
- **Email Integration**: Nodemailer for contact form submissions
- **File Upload**: Support for image uploads (ready for Cloudinary)
- **Input Validation**: Server-side validation with express-validator
- **Error Handling**: Comprehensive error handling and logging
- **Security**: Helmet, CORS, rate limiting, and other security measures

## 🏗️ Tech Stack

### Frontend

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email sending
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
portfolio/
├── frontend/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── admin/        # Admin panel components
│   │   │   └── sections/     # Page sections
│   │   ├── context/          # React contexts
│   │   ├── pages/            # Page components
│   │   ├── utils/            # Utility functions
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
├── backend/                  # Express backend
│   ├── middleware/           # Custom middleware
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   ├── server.js
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**

   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**

   Create `.env` file in the backend directory:

   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=30d

   # Email Configuration (optional)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password

   # Frontend URL
   CLIENT_URL=http://localhost:3000
   ```

5. **Database Setup**

   Make sure MongoDB is running, then start the backend to create the database structure.

6. **Start Development Servers**

   Backend (in backend directory):

   ```bash
   npm run dev
   ```

   Frontend (in frontend directory):

   ```bash
   npm start
   ```

7. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Admin Panel: http://localhost:3000/admin

## 🔐 Admin Setup

To create an admin account, you can use the registration endpoint (should be secured in production):

```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@example.com",
  "password": "securepassword"
}
```

## 📝 API Documentation

### Authentication

- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project (Admin only)
- `PUT /api/projects/:id` - Update project (Admin only)
- `DELETE /api/projects/:id` - Delete project (Admin only)

### Testimonials

- `GET /api/testimonials` - Get approved testimonials
- `GET /api/testimonials/admin` - Get all testimonials (Admin only)
- `POST /api/testimonials` - Submit testimonial
- `PUT /api/testimonials/:id/approve` - Approve testimonial (Admin only)
- `DELETE /api/testimonials/:id` - Delete testimonial (Admin only)

### Contact

- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (Admin only)
- `PUT /api/contact/:id/read` - Mark as read (Admin only)
- `DELETE /api/contact/:id` - Delete message (Admin only)

### Skills

- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (Admin only)
- `PUT /api/skills/:id` - Update skill (Admin only)
- `DELETE /api/skills/:id` - Delete skill (Admin only)

## 🎨 Customization

### Colors and Theming

Edit `frontend/tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom primary colors
      }
    }
  }
}
```

### Content

1. Update personal information in the Hero section (`HeroSection.js`)
2. Modify the About section content (`About.js`)
3. Add your projects through the admin panel
4. Customize social media links throughout the components

### Styling

- Global styles: `frontend/src/index.css`
- Component styles: Tailwind classes in each component
- Custom animations: Framer Motion variants in `utils/helpers.js`

## 🚀 Deployment

### Frontend (Vercel)

1. Build the project: `npm run build`
2. Deploy to Vercel: Connect your GitHub repo
3. Set environment variables in Vercel dashboard

### Backend (Railway/Render)

1. Create account on Railway or Render
2. Connect your GitHub repository
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)

1. Create MongoDB Atlas account
2. Create cluster and database
3. Update `MONGODB_URI` in environment variables

## 🔧 Performance Optimizations

- **Code Splitting**: React lazy loading for admin components
- **Image Optimization**: Optimized images and lazy loading
- **Caching**: Browser caching for static assets
- **Minification**: Production builds are minified
- **Compression**: Gzip compression for API responses

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for password security
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured CORS for secure cross-origin requests
- **Rate Limiting**: API rate limiting to prevent abuse
- **Helmet**: Security headers middleware

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend framework
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library

## 📞 Support

If you have any questions or need help with setup, please:

1. Check the documentation above
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy coding! 🚀**
