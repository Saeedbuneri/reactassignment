import '../styles/Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>React SPA</h3>
            <p>A modern single page application built with React</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <p>Built for Web Development Assignment</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} React SPA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer