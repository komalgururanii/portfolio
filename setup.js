const fs = require("fs");
const path = require("path");

console.log("🚀 Setting up your Portfolio Development Environment...\n");

// Create environment files if they don't exist
const backendEnvPath = path.join(__dirname, "backend", ".env");
const frontendEnvPath = path.join(__dirname, "frontend", ".env");

if (!fs.existsSync(backendEnvPath)) {
  const backendEnv = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
CLIENT_URL=http://localhost:3000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123`;

  fs.writeFileSync(backendEnvPath, backendEnv);
  console.log("✅ Created backend/.env file");
}

if (!fs.existsSync(frontendEnvPath)) {
  const frontendEnv = `REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ADMIN_EMAIL=admin@portfolio.com`;

  fs.writeFileSync(frontendEnvPath, frontendEnv);
  console.log("✅ Created frontend/.env file");
}

console.log("\n🎉 Setup Complete! Your portfolio is ready for development.\n");

console.log("📋 Next Steps:");
console.log("1. Start development: npm run dev");
console.log("2. Open http://localhost:3000 to view your portfolio");
console.log("3. Access admin panel at http://localhost:3000/admin");
console.log("4. Default admin credentials: admin@portfolio.com / admin123");
console.log(
  "\n💡 Make sure MongoDB is running before starting the development server."
);
console.log(
  "📖 Check README.md for detailed setup instructions and customization guide."
);
