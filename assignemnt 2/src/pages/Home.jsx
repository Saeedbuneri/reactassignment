import { useState } from 'react'
import ServiceCard from '../components/ServiceCard'
import Button from '../components/Button'
import '../styles/Home.css'

const Home = () => {
  const [services] = useState([
    {
      id: 1,
      title: 'Web Development',
      description: 'Modern, responsive websites built with the latest technologies',
      price: 1500,
      duration: 'project',
      icon: '💻'
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications for iOS and Android',
      price: 2500,
      duration: 'project',
      icon: '📱'
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interface designs',
      price: 800,
      duration: 'project',
      icon: '🎨'
    },
    {
      id: 4,
      title: 'Consulting',
      description: 'Expert advice and guidance for your tech projects',
      price: 150,
      duration: 'hour',
      icon: '🧠'
    },
    {
      id: 5,
      title: 'Maintenance',
      description: 'Ongoing support and maintenance for your applications',
      price: 500,
      duration: 'month',
      icon: '🔧'
    },
    {
      id: 6,
      title: 'Training',
      description: 'Professional training sessions for your development team',
      price: 200,
      duration: 'hour',
      icon: '📚'
    }
  ])

  const [featuredCount, setFeaturedCount] = useState(3)

  const handleShowMore = () => {
    setFeaturedCount(featuredCount === 3 ? services.length : 3)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to React SPA
          </h1>
          <p className="hero-subtitle">
            A modern single page application demonstrating React concepts including 
            JSX, components, state management, props, and routing.
          </p>
          <div className="hero-buttons">
            <Button variant="primary" size="large">
              Get Started
            </Button>
            <Button variant="secondary" size="large">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Professional services tailored to your needs
          </p>
          
          {/* Dynamic rendering using map() */}
          <div className="services-grid">
            {services.slice(0, featuredCount).map(service => (
              <ServiceCard 
                key={service.id} 
                service={service} 
              />
            ))}
          </div>
          
          <div className="services-actions">
            <Button 
              variant="outline" 
              onClick={handleShowMore}
            >
              {featuredCount === 3 ? 'Show All Services' : 'Show Less'}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">React Features Demonstrated</h2>
          <div className="features-grid">
            <div className="feature-item">
              <h3>JSX Syntax</h3>
              <p>Modern JavaScript XML syntax for building UI components</p>
            </div>
            <div className="feature-item">
              <h3>Component Reusability</h3>
              <p>Modular components that can be reused throughout the application</p>
            </div>
            <div className="feature-item">
              <h3>State Management</h3>
              <p>useState hook for managing component state and data</p>
            </div>
            <div className="feature-item">
              <h3>Props Communication</h3>
              <p>Data flow between parent and child components using props</p>
            </div>
            <div className="feature-item">
              <h3>React Router</h3>
              <p>Client-side routing for seamless navigation</p>
            </div>
            <div className="feature-item">
              <h3>Dynamic Rendering</h3>
              <p>Dynamic content rendering using map() function</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home