import './Footer.css'

const LogoIcon = () => (
  <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="32" height="32" rx="8" fill="url(#logoGrad2)" />
    <path d="M20 12v16M12 20h16" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
    <defs>
      <linearGradient id="logoGrad2" x1="4" y1="4" x2="36" y2="36">
        <stop stopColor="#14b8a6"/><stop offset="1" stopColor="#0ea5e9"/>
      </linearGradient>
    </defs>
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#" className="nav-logo">
            <LogoIcon />
            <span>Health<strong>Bridge</strong></span>
          </a>
          <p>Connecting patients, volunteers, and healthcare professionals through intelligent automation.</p>
        </div>

        <div className="footer-links">
          <h5>Quick Links</h5>
          <a href="#hero">Home</a>
          <a href="#features">Features</a>
          <a href="#forms">Get Involved</a>
          <a href="#faq">FAQ</a>
        </div>

        <div className="footer-links">
          <h5>Support</h5>
          <a href="#forms">Patient Support</a>
          <a href="#forms">Volunteer</a>
          <a href="#faq">Healthcare FAQ</a>
          <a href="#forms">Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 HealthBridge. All rights reserved. Built with ❤️ for better healthcare.</p>
      </div>
    </footer>
  )
}
