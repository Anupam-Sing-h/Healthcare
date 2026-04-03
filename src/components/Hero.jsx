import { useEffect, useRef } from 'react'
import './Hero.css'

function Counter({ target }) {
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          const duration = 2000
          const start = performance.now()

          const update = (now) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            el.textContent = Math.round(target * eased).toLocaleString()
            if (progress < 1) requestAnimationFrame(update)
          }
          requestAnimationFrame(update)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return <span className="stat-number" ref={ref}>0</span>
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Background effects */}
      <div className="hero-bg-effects">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <svg className="hero-pulse-line" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <polyline
            className="pulse-path"
            points="0,60 150,60 180,20 210,100 240,60 400,60 430,30 460,90 490,60 700,60 730,10 760,110 790,60 1200,60"
          />
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          AI-Powered Healthcare Support
        </div>

        <h1>
          Connecting Care,<br />
          <span className="gradient-text">Empowering Lives</span>
        </h1>

        <p className="hero-subtitle">
          HealthBridge simplifies patient support, volunteer coordination, and healthcare
          communication — powered by intelligent automation and a mission to make care
          accessible to everyone.
        </p>

        <div className="hero-actions">
          <a href="#forms" className="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <line x1="19" y1="8" x2="19" y2="14"/>
              <line x1="22" y1="11" x2="16" y2="11"/>
            </svg>
            Get Involved
          </a>
          <a href="#faq" className="btn btn-ghost">
            Learn More
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <Counter target={2400} />
            <span className="stat-label">Patients Helped</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <Counter target={580} />
            <span className="stat-label">Volunteers</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <Counter target={98} />
            <span className="stat-label">% Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  )
}
