import { useState } from 'react'
import './Navbar.css'

const LogoIcon = () => (
  <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="32" height="32" rx="8" fill="url(#logoGrad)" />
    <path d="M20 12v16M12 20h16" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
    <defs>
      <linearGradient id="logoGrad" x1="4" y1="4" x2="36" y2="36">
        <stop stopColor="#14b8a6"/><stop offset="1" stopColor="#0ea5e9"/>
      </linearGradient>
    </defs>
  </svg>
)

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#hero', label: 'Home' },
    { href: '#features', label: 'Features' },
    { href: '#forms', label: 'Get Involved' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#" className="nav-logo" aria-label="HealthBridge Home">
          <LogoIcon />
          <span>Health<strong>Bridge</strong></span>
        </a>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
