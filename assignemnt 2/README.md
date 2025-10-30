# React SPA Assignment

A comprehensive ReactJS Single Page Application demonstrating core React concepts and modern web development practices.

## 🚀 Live Demo

Visit the application at: [http://localhost:5173/](http://localhost:5173/) (when running locally)

## 📋 Features

This React SPA demonstrates the following key concepts:

### ✅ React Core Concepts
- **JSX Syntax**: Modern JavaScript XML syntax for building UI components
- **Functional Components**: Modern React components using hooks
- **useState Hook**: State management for dynamic data
- **Props Communication**: Data flow between parent and child components
- **React Router**: Client-side routing for seamless navigation
- **Dynamic Rendering**: Using map() function for list rendering

### 🎯 Application Features
- **Responsive Design**: Mobile-first responsive layout
- **Navigation**: Sticky navigation bar with active state indicators
- **Dynamic Services**: Interactive service cards with show/hide functionality
- **Contact Form**: Fully functional contact form with validation
- **Team Showcase**: Dynamic team member cards
- **Professional Styling**: Modern CSS with gradients and animations

## 🏗️ Project Structure

```
react-spa-assignment/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button.jsx     # Reusable button component
│   │   ├── Footer.jsx     # Site footer
│   │   ├── Navbar.jsx     # Navigation component
│   │   └── ServiceCard.jsx # Service display card
│   ├── pages/             # Page components
│   │   ├── About.jsx      # About page with team info
│   │   ├── Contact.jsx    # Contact form page
│   │   └── Home.jsx       # Landing page with services
│   ├── styles/            # CSS stylesheets
│   │   ├── App.css        # Main app styles
│   │   ├── About.css      # About page styles
│   │   ├── Button.css     # Button component styles
│   │   ├── Contact.css    # Contact page styles
│   │   ├── Footer.css     # Footer styles
│   │   ├── Home.css       # Home page styles
│   │   ├── Navbar.css     # Navigation styles
│   │   ├── ServiceCard.css # Service card styles
│   │   └── index.css      # Global styles
│   ├── App.jsx            # Main application component
│   └── main.jsx           # Application entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

## 🛠️ Technologies Used

### Frontend
- **React 18**: Modern React with Hooks
- **React Router DOM**: Client-side routing
- **Vite**: Fast build tool and development server
- **Modern CSS**: Flexbox, Grid, Gradients, Animations

### Development Tools
- **ESLint**: Code linting and formatting
- **Vite**: Development server and build tool
- **npm**: Package management

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If cloning from a repository
   git clone <repository-url>
   cd react-spa-assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:5173/](http://localhost:5173/)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages Overview

### 🏠 Home Page (`/`)
- **Hero Section**: Welcome message with call-to-action buttons
- **Services Grid**: Dynamic service cards rendered using map()
- **Features Section**: Highlighting React concepts demonstrated
- **Interactive Elements**: Show/hide services functionality

### ℹ️ About Page (`/about`)
- **Company Information**: Tabbed interface for mission, vision, values
- **Team Section**: Dynamic team member cards with skills
- **Technology Stack**: Technologies and concepts used in the project
- **Interactive Tabs**: State-managed tab switching

### 📞 Contact Page (`/contact`)
- **Contact Information**: Business contact details
- **Contact Form**: Fully functional form with validation
- **FAQ Section**: Common questions and answers
- **Form Validation**: Real-time validation with error messages

## 🎨 React Concepts Demonstrated

### 1. **Component Architecture**
```jsx
// Reusable components with props
<ServiceCard service={serviceData} />
<Button variant="primary" size="large">Click Me</Button>
```

### 2. **State Management**
```jsx
// useState hook for local state
const [services, setServices] = useState([...])
const [activeTab, setActiveTab] = useState('mission')
```

### 3. **Dynamic Rendering**
```jsx
// Using map() for dynamic lists
{services.map(service => (
  <ServiceCard key={service.id} service={service} />
))}
```

### 4. **Event Handling**
```jsx
// Interactive form handling
const handleSubmit = (e) => {
  e.preventDefault()
  // Form logic
}
```

### 5. **Conditional Rendering**
```jsx
// Conditional display based on state
{isSubmitted ? <SuccessMessage /> : <ContactForm />}
```

## 🎯 Key Learning Outcomes

This project demonstrates proficiency in:

1. **Modern React Development**: Functional components with hooks
2. **Component-Based Architecture**: Reusable and maintainable code
3. **State Management**: Local state with useState hook
4. **Routing**: Single Page Application navigation
5. **Form Handling**: User input and validation
6. **CSS Styling**: Modern responsive design
7. **Project Organization**: Clean folder structure and file organization

## 🌟 Notable Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Interactive UI**: Hover effects, animations, and state changes
- **Form Validation**: Real-time validation with user feedback
- **Professional Styling**: Modern design with gradients and shadows
- **Code Quality**: Clean, readable, and well-commented code
- **Component Reusability**: DRY principle with reusable components

## 📝 Assignment Requirements Met

✅ **JSX syntax and multiple reusable components**
✅ **State and props with communication between components**
✅ **React Router navigation with Home, About, Contact pages**
✅ **Dynamic data rendering using map() function**
✅ **Component styling using CSS**
✅ **App.jsx as main entry file**
✅ **Organized components/ and pages/ folders**
✅ **Navigation bar and footer**
✅ **List of services rendered from state using map()**
✅ **Modern React Hooks (useState)**
✅ **Clean code and professional UI**

## 🤝 Contributing

This is an educational project. Feel free to explore the code and suggest improvements!

## 📄 License

This project is created for educational purposes as part of a Web Development assignment.

---

**Built with ❤️ using React and Vite**