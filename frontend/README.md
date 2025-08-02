# Portfolio Frontend

Modern React frontend for the developer portfolio website with Tailwind CSS and Framer Motion animations.

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App (not recommended)
```

## 📁 Project Structure

```
src/
├── components/           # Reusable components
│   ├── admin/           # Admin panel components
│   ├── sections/        # Page sections (Hero, Projects, etc.)
│   ├── Footer.js
│   ├── Navbar.js
│   └── ScrollToTop.js
├── context/             # React contexts
│   └── ThemeContext.js  # Dark mode context
├── pages/               # Page components
│   ├── Home.js
│   ├── About.js
│   ├── Projects.js
│   ├── Contact.js
│   └── Admin.js
├── utils/               # Utility functions
│   ├── api.js          # API calls
│   └── helpers.js      # Helper functions
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🎨 Styling

### Tailwind CSS

The project uses Tailwind CSS for styling. Key configuration:

- **Colors**: Custom primary color palette
- **Dark Mode**: Class-based dark mode
- **Animations**: Custom animations and transitions
- **Components**: Reusable component classes

### Custom CSS Classes

```css
.btn-primary
  #
  Primary
  button
  style
  .btn-secondary
  #
  Secondary
  button
  style
  .btn-outline
  #
  Outline
  button
  style
  .card
  #
  Card
  component
  .glass
  #
  Glass
  morphism
  effect
  .gradient-text
  #
  Gradient
  text
  effect
  .section-padding
  #
  Standard
  section
  padding
  .container-custom
  #
  Custom
  container;
```

### Animations

Using Framer Motion for animations:

- Page transitions
- Component animations
- Scroll-triggered animations
- Loading states

## 🧩 Components

### Layout Components

- **Navbar**: Responsive navigation with dark mode toggle
- **Footer**: Footer with social links and contact info
- **ScrollToTop**: Floating scroll-to-top button

### Section Components

- **HeroSection**: Landing page hero with animations
- **SkillsPreview**: Skills showcase with progress bars
- **ProjectsPreview**: Featured projects grid
- **TestimonialsPreview**: Client testimonials carousel
- **CTASection**: Call-to-action section

### Admin Components

- **AdminLogin**: Secure admin authentication
- **AdminLayout**: Admin panel layout with sidebar
- **AdminDashboard**: Overview and statistics
- **AdminProjects**: Project management interface
- **AdminTestimonials**: Testimonial management
- **AdminContacts**: Contact message management
- **AdminSkills**: Skills management

## 🔧 State Management

### Context API

- **ThemeContext**: Manages dark/light mode state
- Local state for component-specific data
- API state management with React hooks

### Local Storage

- Theme preference
- Authentication tokens
- User preferences

## 📡 API Integration

### API Client

Located in `utils/api.js`:

- Axios instance with interceptors
- Authentication token management
- Error handling
- Request/response transformations

### API Functions

```javascript
// Authentication
authAPI.login(credentials);
authAPI.register(userData);
authAPI.getProfile();

// Projects
projectsAPI.getAll(params);
projectsAPI.create(data);
projectsAPI.update(id, data);
projectsAPI.delete(id);

// Testimonials
testimonialsAPI.getAll(params);
testimonialsAPI.create(data);
testimonialsAPI.approve(id);

// Contact
contactAPI.send(data);
contactAPI.getAll(params);

// Skills
skillsAPI.getAll(params);
skillsAPI.create(data);
```

## 🎭 Theme System

### Dark Mode

- System preference detection
- Manual toggle
- Persistent storage
- Smooth transitions

### Color Palette

```javascript
// Primary colors
primary: {
  50: '#eff6ff',
  100: '#dbeafe',
  // ... up to 900
}

// Dark theme colors
dark: {
  100: '#1f2937',
  200: '#111827',
  300: '#0f172a',
  400: '#0d1117',
}
```

## 📱 Responsive Design

### Breakpoints

- `sm`: 640px and up
- `md`: 768px and up
- `lg`: 1024px and up
- `xl`: 1280px and up
- `2xl`: 1536px and up

### Mobile-First Approach

All components are designed mobile-first with progressive enhancement for larger screens.

## ⚡ Performance

### Optimizations

- **Code Splitting**: Lazy loading for admin components
- **Image Optimization**: Responsive images with lazy loading
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Browser caching strategies

### Lighthouse Scores

Target scores:

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

## 🎨 Customization

### Personal Information

Update the following files:

- `components/sections/HeroSection.js` - Name, role, bio
- `pages/About.js` - Detailed about information
- `components/Footer.js` - Social links and contact info

### Colors and Branding

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your brand colors
      }
    }
  }
}
```

### Content

- Social media links
- Contact information
- CV/resume download link
- Profile images

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

1. Build the project: `npm run build`
2. Drag and drop `build` folder to Netlify
3. Configure environment variables

### Environment Variables for Production

```env
REACT_APP_API_URL=https://your-backend-url.com/api
```

## 🧪 Testing

### Running Tests

```bash
npm test              # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

### Test Structure

- Component tests
- Integration tests
- E2E tests (planned)

## 🛠️ Development

### Adding New Pages

1. Create component in `pages/`
2. Add route in `App.js`
3. Update navigation in `Navbar.js`

### Adding New Components

1. Create component file
2. Follow existing patterns
3. Add to appropriate directory
4. Include proper prop types

### Code Style

- Use functional components with hooks
- Follow React best practices
- Use Tailwind for styling
- Include proper error handling

## 📚 Dependencies

### Core

- `react` - UI library
- `react-dom` - DOM renderer
- `react-router-dom` - Routing
- `framer-motion` - Animations
- `axios` - HTTP client

### UI & Styling

- `tailwindcss` - CSS framework
- `react-icons` - Icon library
- `react-hot-toast` - Notifications

### Development

- `react-scripts` - Build tools
- `autoprefixer` - CSS processing
- `postcss` - CSS transformation

## 🔍 SEO Optimization

### Meta Tags

- Dynamic page titles
- Meta descriptions
- Open Graph tags
- Twitter cards

### Semantic HTML

- Proper heading hierarchy
- Semantic elements
- ARIA labels
- Alt text for images

## 🌐 Browser Support

### Supported Browsers

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Polyfills

Included via React Scripts for:

- ES6+ features
- CSS Grid/Flexbox
- IntersectionObserver

## 🤝 Contributing

1. Follow component patterns
2. Use TypeScript-style prop documentation
3. Include responsive design
4. Test on multiple devices
5. Follow accessibility guidelines

---

For more information, see the main [README.md](../README.md) file.
