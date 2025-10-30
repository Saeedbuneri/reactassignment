import { useState } from 'react'
import Button from '../components/Button'
import '../styles/Contact.css'

const Contact = () => {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  // Contact information data
  const [contactInfo] = useState([
    {
      id: 1,
      type: 'Email',
      value: 'contact@reactspa.com',
      icon: '📧'
    },
    {
      id: 2,
      type: 'Phone',
      value: '+1 (555) 123-4567',
      icon: '📞'
    },
    {
      id: 3,
      type: 'Address',
      value: '123 React Street, SPA City, RC 12345',
      icon: '📍'
    },
    {
      id: 4,
      type: 'Business Hours',
      value: 'Mon-Fri: 9AM-6PM',
      icon: '🕒'
    }
  ])

  // Form validation
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      // Simulate form submission
      console.log('Form submitted:', formData)
      setIsSubmitted(true)
      
      // Reset form after submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
        setIsSubmitted(false)
      }, 3000)
    }
  }

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">
            Get in touch with our team - we'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>
                Have questions about our services or want to discuss your project? 
                We're here to help! Reach out to us using any of the methods below.
              </p>
              
              {/* Dynamic contact info rendering using map() */}
              <div className="contact-methods">
                {contactInfo.map(info => (
                  <div key={info.id} className="contact-method">
                    <div className="contact-icon">{info.icon}</div>
                    <div className="contact-details">
                      <h4>{info.type}</h4>
                      <p>{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <span className="social-icon">📘</span>
                  <span className="social-icon">🐦</span>
                  <span className="social-icon">📸</span>
                  <span className="social-icon">💼</span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              
              {isSubmitted ? (
                <div className="success-message">
                  <h3>Thank You! 🎉</h3>
                  <p>Your message has been sent successfully. We'll get back to you soon!</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={errors.name ? 'error' : ''}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={errors.email ? 'error' : ''}
                      placeholder="Enter your email address"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={errors.subject ? 'error' : ''}
                      placeholder="What's this about?"
                    />
                    {errors.subject && <span className="error-text">{errors.subject}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={errors.message ? 'error' : ''}
                      placeholder="Tell us more about your project or inquiry..."
                      rows="6"
                    ></textarea>
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>

                  <Button type="submit" variant="primary" size="large">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How long does a typical project take?</h4>
              <p>Project timelines vary based on complexity, but most web development projects take 4-12 weeks.</p>
            </div>
            <div className="faq-item">
              <h4>Do you provide ongoing support?</h4>
              <p>Yes, we offer maintenance and support packages to keep your application running smoothly.</p>
            </div>
            <div className="faq-item">
              <h4>What technologies do you work with?</h4>
              <p>We specialize in modern web technologies including React, Node.js, and cloud platforms.</p>
            </div>
            <div className="faq-item">
              <h4>Can you help with existing projects?</h4>
              <p>Absolutely! We can help improve, maintain, or add features to your existing applications.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact