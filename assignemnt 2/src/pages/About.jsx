import { useState } from 'react'
import Button from '../components/Button'
import '../styles/About.css'

const About = () => {
  const [activeTab, setActiveTab] = useState('mission')
  
  // Team data - demonstrates state and props
  const [teamMembers] = useState([
    {
      id: 1,
      name: 'Sarah khan',
      role: 'Frontend Developer',
      experience: '5 years',
      skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
      avatar: '👩‍💻'
    },
    {
      id: 2,
      name: 'Saeed Buneri',
      role: 'Backend Developer',
      experience: '7 years',
      skills: ['Node.js', 'Python', 'MongoDB', 'AWS'],
      avatar: '👨‍💻'
    },
    {
      id: 3,
      name: 'Emran khan',
      role: 'UI/UX Designer',
      experience: '4 years',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      avatar: '👩‍🎨'
    },
    {
      id: 4,
      name: 'Dawood Khan',
      role: 'Full Stack Developer',
      experience: '6 years',
      skills: ['React', 'Express', 'PostgreSQL', 'Docker'],
      avatar: '👨‍💼'
    }
  ])

  const tabs = {
    mission: {
      title: 'Our Mission',
      content: 'We strive to create innovative web solutions that help businesses thrive in the digital age. Our mission is to deliver high-quality, scalable applications that provide exceptional user experiences.'
    },
    vision: {
      title: 'Our Vision',
      content: 'To be the leading provider of cutting-edge web development services, setting new standards for innovation, quality, and customer satisfaction in the technology industry.'
    },
    values: {
      title: 'Our Values',
      content: 'Innovation, Quality, Collaboration, and Customer Success are the core values that drive everything we do. We believe in continuous learning and staying ahead of technological trends.'
    }
  }

  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About Us</h1>
          <p className="page-subtitle">
            Learn more about our team, mission, and the technology behind this React SPA
          </p>
        </div>
      </section>

      {/* Company Info Tabs */}
      <section className="company-info">
        <div className="container">
          <div className="tabs">
            <div className="tab-buttons">
              {Object.keys(tabs).map(tab => (
                <button
                  key={tab}
                  className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tabs[tab].title}
                </button>
              ))}
            </div>
            <div className="tab-content">
              <h3>{tabs[activeTab].title}</h3>
              <p>{tabs[activeTab].content}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">
            Talented professionals dedicated to delivering excellence
          </p>
          
          {/* Dynamic team rendering using map() */}
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-avatar">
                  {member.avatar}
                </div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-experience">{member.experience} experience</p>
                <div className="team-skills">
                  {member.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="tech-stack">
        <div className="container">
          <h2 className="section-title">Technology Stack</h2>
          <p className="section-subtitle">
            This React SPA demonstrates the following technologies and concepts:
          </p>
          
          <div className="tech-categories">
            <div className="tech-category">
              <h3>Frontend</h3>
              <ul>
                <li>React 18 with Hooks</li>
                <li>React Router DOM</li>
                <li>Modern CSS</li>
                <li>Vite Build Tool</li>
              </ul>
            </div>
            <div className="tech-category">
              <h3>React Concepts</h3>
              <ul>
                <li>Functional Components</li>
                <li>useState Hook</li>
                <li>Props & Component Communication</li>
                <li>Dynamic Rendering with map()</li>
              </ul>
            </div>
            <div className="tech-category">
              <h3>Architecture</h3>
              <ul>
                <li>Single Page Application</li>
                <li>Component-based Structure</li>
                <li>Reusable Components</li>
                <li>Clean File Organization</li>
              </ul>
            </div>
          </div>

          <div className="cta-section">
            <Button variant="primary" size="large">
              View Source Code
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About