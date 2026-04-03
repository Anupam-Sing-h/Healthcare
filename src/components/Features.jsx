import { useEffect, useRef } from 'react'
import './Features.css'

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
    title: 'Patient Support',
    desc: 'Submit support requests, track progress, and receive timely follow-ups from our healthcare coordination team.',
    accent: '#14b8a6',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Volunteer Network',
    desc: 'Register as a volunteer and get matched to healthcare initiatives in your area. Every hand counts.',
    accent: '#8b5cf6',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    title: 'AI FAQ Chatbot',
    desc: 'Get instant answers to common healthcare questions with our intelligent chatbot — available 24/7.',
    accent: '#f59e0b',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    title: 'Auto-Response System',
    desc: 'Instant confirmation emails and data summaries when you submit any form — no more waiting.',
    accent: '#ec4899',
  },
]

function FeatureCard({ icon, title, desc, accent, delay }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('visible')
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="feature-card"
      ref={ref}
      style={{ '--accent': accent, transitionDelay: `${delay}s` }}
    >
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="section-header">
        <span className="section-tag">Why HealthBridge?</span>
        <h2>Built for <span className="gradient-text">Modern Healthcare</span></h2>
        <p>Streamlined tools that connect patients, volunteers, and healthcare providers.</p>
      </div>

      <div className="features-grid">
        {features.map((f, i) => (
          <FeatureCard key={f.title} {...f} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
