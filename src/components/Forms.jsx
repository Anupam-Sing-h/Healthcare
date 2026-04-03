import { useState, useRef, useEffect } from 'react'
import './Forms.css'

/* ---- Icons ---- */
const IconSend = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
)
const IconHeart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
)
const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)
const IconPulse = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
)
const IconCheck = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const tabs = [
  { id: 'patient', label: 'Patient Support', icon: <IconPulse /> },
  { id: 'volunteer', label: 'Volunteer', icon: <IconHeart /> },
  { id: 'contact', label: 'Contact Us', icon: <IconMail /> },
]

/* ---- Validation helpers ---- */
function validate(fields) {
  const errors = {}
  for (const [key, { value, required, type }] of Object.entries(fields)) {
    if (required && !value.trim()) errors[key] = true
    if (type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[key] = true
  }
  return errors
}

function generateSummary(formType, data) {
  const now = new Date()
  const refId = `HB-${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}-${Math.random().toString(36).substring(2,8).toUpperCase()}`
  const ts = now.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
  return { refId, ts, formType, data }
}

/* ---- Modal Component ---- */
function SummaryModal({ summary, onClose }) {
  if (!summary) return null
  const { refId, ts, formType, data } = summary

  return (
    <div className={`modal-overlay${summary ? ' active' : ''}`} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-icon success"><IconCheck /></div>
          <h3>Submission Received!</h3>
          <p>Here's your AI-generated summary:</p>
        </div>
        <div className="modal-body">
          <div className="summary-row"><span className="summary-label">Ref ID</span><span className="summary-value">{refId}</span></div>
          <div className="summary-row"><span className="summary-label">Submitted</span><span className="summary-value">{ts}</span></div>
          <div className="summary-row"><span className="summary-label">Type</span><span className="summary-value">{formType}</span></div>
          {Object.entries(data).map(([k, v]) => v ? (
            <div className="summary-row" key={k}>
              <span className="summary-label">{k.charAt(0).toUpperCase() + k.slice(1)}</span>
              <span className="summary-value">{v}</span>
            </div>
          ) : null)}
          <div className="summary-confirm">
            ✅ Auto-confirmation email will be sent to <strong>{data.email}</strong>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  )
}

/* ---- Main Forms Component ---- */
export default function Forms() {
  const [activeTab, setActiveTab] = useState('patient')
  const [errors, setErrors] = useState({})
  const [summary, setSummary] = useState(null)
  const containerRef = useRef(null)

  // Scroll reveal
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('visible') }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  /* ---- Patient form state ---- */
  const [patient, setPatient] = useState({ name: '', email: '', phone: '', urgency: '', message: '' })

  const submitPatient = (e) => {
    e.preventDefault()
    const errs = validate({
      name: { value: patient.name, required: true },
      email: { value: patient.email, required: true, type: 'email' },
      urgency: { value: patient.urgency, required: true },
      message: { value: patient.message, required: true },
    })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSummary(generateSummary('Patient Support Request', patient))
    setPatient({ name: '', email: '', phone: '', urgency: '', message: '' })
  }

  /* ---- Volunteer form state ---- */
  const [volunteer, setVolunteer] = useState({ name: '', email: '', phone: '', availability: '', skills: '' })

  const submitVolunteer = (e) => {
    e.preventDefault()
    const errs = validate({
      name: { value: volunteer.name, required: true },
      email: { value: volunteer.email, required: true, type: 'email' },
      availability: { value: volunteer.availability, required: true },
    })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSummary(generateSummary('Volunteer Registration', volunteer))
    setVolunteer({ name: '', email: '', phone: '', availability: '', skills: '' })
  }

  /* ---- Contact form state ---- */
  const [contact, setContact] = useState({ name: '', email: '', subject: '', message: '' })

  const submitContact = (e) => {
    e.preventDefault()
    const errs = validate({
      name: { value: contact.name, required: true },
      email: { value: contact.email, required: true, type: 'email' },
      subject: { value: contact.subject, required: true },
      message: { value: contact.message, required: true },
    })
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSummary(generateSummary('Contact Inquiry', contact))
    setContact({ name: '', email: '', subject: '', message: '' })
  }

  const clearError = (key) => setErrors(prev => { const n = { ...prev }; delete n[key]; return n })

  return (
    <section id="forms" className="forms-section">
      <div className="section-header">
        <span className="section-tag">Get Involved</span>
        <h2>We're Here to <span className="gradient-text">Help</span></h2>
        <p>Choose a form below to get started. All submissions receive an instant AI-generated summary &amp; confirmation.</p>
      </div>

      <div className="form-container" ref={containerRef}>
        {/* Tab Nav */}
        <div className="tab-nav" role="tablist">
          {tabs.map(t => (
            <button
              key={t.id}
              className={`tab-btn${activeTab === t.id ? ' active' : ''}`}
              onClick={() => { setActiveTab(t.id); setErrors({}) }}
              role="tab"
              aria-selected={activeTab === t.id}
            >
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* Patient Support */}
        {activeTab === 'patient' && (
          <form className="form-panel active" onSubmit={submitPatient} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="p-name">Full Name <span className="required">*</span></label>
                <input id="p-name" className={errors.name ? 'error' : ''} value={patient.name}
                  onChange={e => { setPatient(p => ({ ...p, name: e.target.value })); clearError('name') }}
                  placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label htmlFor="p-email">Email Address <span className="required">*</span></label>
                <input id="p-email" type="email" className={errors.email ? 'error' : ''} value={patient.email}
                  onChange={e => { setPatient(p => ({ ...p, email: e.target.value })); clearError('email') }}
                  placeholder="john@example.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="p-phone">Phone Number</label>
                <input id="p-phone" type="tel" value={patient.phone}
                  onChange={e => setPatient(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+1 (555) 123-4567" />
              </div>
              <div className="form-group">
                <label htmlFor="p-urgency">Urgency Level <span className="required">*</span></label>
                <select id="p-urgency" className={errors.urgency ? 'error' : ''} value={patient.urgency}
                  onChange={e => { setPatient(p => ({ ...p, urgency: e.target.value })); clearError('urgency') }}>
                  <option value="" disabled>Select urgency</option>
                  <option value="Low — General inquiry">Low — General inquiry</option>
                  <option value="Medium — Needs attention">Medium — Needs attention</option>
                  <option value="High — Urgent support needed">High — Urgent support needed</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="p-msg">Describe Your Situation <span className="required">*</span></label>
              <textarea id="p-msg" rows="4" className={errors.message ? 'error' : ''} value={patient.message}
                onChange={e => { setPatient(p => ({ ...p, message: e.target.value })); clearError('message') }}
                placeholder="Tell us how we can help you..." />
            </div>
            <button type="submit" className="btn btn-primary btn-submit"><IconSend /> Submit Request</button>
          </form>
        )}

        {/* Volunteer */}
        {activeTab === 'volunteer' && (
          <form className="form-panel active" onSubmit={submitVolunteer} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="v-name">Full Name <span className="required">*</span></label>
                <input id="v-name" className={errors.name ? 'error' : ''} value={volunteer.name}
                  onChange={e => { setVolunteer(v => ({ ...v, name: e.target.value })); clearError('name') }}
                  placeholder="Jane Smith" />
              </div>
              <div className="form-group">
                <label htmlFor="v-email">Email Address <span className="required">*</span></label>
                <input id="v-email" type="email" className={errors.email ? 'error' : ''} value={volunteer.email}
                  onChange={e => { setVolunteer(v => ({ ...v, email: e.target.value })); clearError('email') }}
                  placeholder="jane@example.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="v-phone">Phone Number</label>
                <input id="v-phone" type="tel" value={volunteer.phone}
                  onChange={e => setVolunteer(v => ({ ...v, phone: e.target.value }))}
                  placeholder="+1 (555) 987-6543" />
              </div>
              <div className="form-group">
                <label htmlFor="v-avail">Availability <span className="required">*</span></label>
                <select id="v-avail" className={errors.availability ? 'error' : ''} value={volunteer.availability}
                  onChange={e => { setVolunteer(v => ({ ...v, availability: e.target.value })); clearError('availability') }}>
                  <option value="" disabled>Select availability</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Weekends">Weekends</option>
                  <option value="Both">Both</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="v-skills">Skills &amp; Experience</label>
              <textarea id="v-skills" rows="4" value={volunteer.skills}
                onChange={e => setVolunteer(v => ({ ...v, skills: e.target.value }))}
                placeholder="Share any relevant skills, certifications, or experience..." />
            </div>
            <button type="submit" className="btn btn-primary btn-submit"><IconHeart /> Register as Volunteer</button>
          </form>
        )}

        {/* Contact */}
        {activeTab === 'contact' && (
          <form className="form-panel active" onSubmit={submitContact} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="c-name">Full Name <span className="required">*</span></label>
                <input id="c-name" className={errors.name ? 'error' : ''} value={contact.name}
                  onChange={e => { setContact(c => ({ ...c, name: e.target.value })); clearError('name') }}
                  placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label htmlFor="c-email">Email Address <span className="required">*</span></label>
                <input id="c-email" type="email" className={errors.email ? 'error' : ''} value={contact.email}
                  onChange={e => { setContact(c => ({ ...c, email: e.target.value })); clearError('email') }}
                  placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="c-subject">Subject <span className="required">*</span></label>
              <input id="c-subject" className={errors.subject ? 'error' : ''} value={contact.subject}
                onChange={e => { setContact(c => ({ ...c, subject: e.target.value })); clearError('subject') }}
                placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label htmlFor="c-msg">Message <span className="required">*</span></label>
              <textarea id="c-msg" rows="4" className={errors.message ? 'error' : ''} value={contact.message}
                onChange={e => { setContact(c => ({ ...c, message: e.target.value })); clearError('message') }}
                placeholder="Write your message here..." />
            </div>
            <button type="submit" className="btn btn-primary btn-submit"><IconMail /> Send Message</button>
          </form>
        )}
      </div>

      <SummaryModal summary={summary} onClose={() => setSummary(null)} />
    </section>
  )
}
