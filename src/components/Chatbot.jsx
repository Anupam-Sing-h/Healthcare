import { useState, useRef, useEffect } from 'react'
import './Chatbot.css'

/* ---- FAQ Knowledge Base ---- */
const faqKnowledge = {
  services: {
    keywords: ['service', 'offer', 'provide', 'do you do', 'what do'],
    answer: 'We offer three core services:<br/><br/>🏥 <strong>Patient Support</strong> — Submit requests for medical assistance coordination, follow-ups, and referrals.<br/>🤝 <strong>Volunteer Network</strong> — Register and get matched with healthcare initiatives in your area.<br/>📬 <strong>Contact & Communication</strong> — Reach our team for general inquiries or partnerships.',
  },
  volunteer: {
    keywords: ['volunteer', 'sign up', 'register', 'help out', 'join'],
    answer: 'Becoming a volunteer is easy!<br/><br/>1️⃣ Navigate to the <strong>Get Involved</strong> section above<br/>2️⃣ Click the <strong>Volunteer</strong> tab<br/>3️⃣ Fill out the registration form with your details and availability<br/><br/>We\'ll match you with healthcare initiatives that fit your skills and schedule. All volunteers receive a confirmation email instantly!',
  },
  hours: {
    keywords: ['hour', 'time', 'when', 'open', 'available', 'schedule'],
    answer: '⏰ Our platform is available <strong>24/7</strong> for form submissions and chatbot support.<br/><br/>Our coordination team operates:<br/>• <strong>Monday – Friday:</strong> 8:00 AM – 6:00 PM<br/>• <strong>Saturday:</strong> 9:00 AM – 2:00 PM<br/>• <strong>Sunday:</strong> Closed (emergency email support available)',
  },
  doctor: {
    keywords: ['doctor', 'medical', 'appointment', 'consult', 'physician'],
    answer: 'To connect with a healthcare professional:<br/><br/>1️⃣ Submit a <strong>Patient Support</strong> request through our form<br/>2️⃣ Set the urgency level appropriately<br/>3️⃣ Our coordination team will match you with available professionals<br/><br/>⚠️ <strong>For emergencies, please call your local emergency number immediately.</strong>',
  },
  cost: {
    keywords: ['cost', 'price', 'fee', 'charge', 'pay', 'free', 'money'],
    answer: '💚 <strong>HealthBridge is completely free!</strong><br/><br/>We\'re a non-profit healthcare support platform. All our services — patient support coordination, volunteer matching, and AI-assisted FAQs — are provided at no cost to you.',
  },
  privacy: {
    keywords: ['privacy', 'data', 'secure', 'information', 'safe', 'confidential'],
    answer: '🔒 Your privacy is our priority.<br/><br/>• All data is <strong>encrypted</strong> in transit and at rest<br/>• We never sell personal information<br/>• Data is only shared with healthcare providers you\'re matched with<br/>• You can request data deletion at any time through our Contact form',
  },
  emergency: {
    keywords: ['emergency', 'urgent', '911', 'critical', 'ambulance'],
    answer: '🚨 <strong>If you\'re experiencing a medical emergency, please call your local emergency number immediately (e.g., 911 in the US).</strong><br/><br/>HealthBridge is a support coordination platform and is not a substitute for emergency medical services. For urgent but non-emergency support, submit a Patient Support request with <strong>High urgency</strong>.',
  },
}

function findAnswer(question) {
  const q = question.toLowerCase()
  for (const topic of Object.values(faqKnowledge)) {
    for (const kw of topic.keywords) {
      if (q.includes(kw)) return topic.answer
    }
  }
  if (/^(hi|hello|hey|greetings|howdy|yo)\b/i.test(q))
    return 'Hello there! 👋 I\'m HealthBot, your healthcare FAQ assistant. How can I help you today? You can ask about our services, volunteering, working hours, costs, or any general questions!'
  if (/\b(thank|thanks|thx)\b/i.test(q))
    return 'You\'re welcome! 😊 I\'m glad I could help. If you have any other questions, feel free to ask!'
  return 'I\'m not sure I have info on that yet, but I\'m learning! 🤔<br/><br/>Here\'s what I can help with:<br/>• Our <strong>services</strong> and programs<br/>• <strong>Volunteer</strong> registration<br/>• <strong>Working hours</strong><br/>• Contacting a <strong>doctor</strong><br/>• <strong>Costs</strong> and pricing<br/>• <strong>Privacy</strong> and data security<br/>• <strong>Emergency</strong> guidance<br/><br/>Or you can reach our team via the <strong>Contact Us</strong> form above!'
}

function timeStr() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

const suggestions = [
  { label: 'What services do you offer?', q: 'What services do you offer?' },
  { label: 'How to volunteer?', q: 'How do I register as a volunteer?' },
  { label: 'Working hours?', q: 'What are your working hours?' },
  { label: 'Contact a doctor?', q: 'How do I contact a doctor?' },
]

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      html: '👋 Hi! I\'m <strong>HealthBot</strong>, your healthcare FAQ assistant. Ask me anything about our services, volunteer programs, or patient support!',
      time: timeStr(),
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)
  const windowRef = useRef(null)

  // Auto-scroll on new message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  // Scroll reveal
  useEffect(() => {
    const el = windowRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add('visible') }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const sendMessage = (text) => {
    if (!text.trim()) return
    const userMsg = { sender: 'user', html: text, time: timeStr() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    const delay = 800 + Math.random() * 1200
    setTimeout(() => {
      setTyping(false)
      const botMsg = { sender: 'bot', html: findAnswer(text), time: timeStr() }
      setMessages(prev => [...prev, botMsg])
    }, delay)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <section id="faq" className="faq-section">
      <div className="section-header">
        <span className="section-tag">AI Assistant</span>
        <h2>Got Questions? <span className="gradient-text">Ask Our AI</span></h2>
        <p>Our intelligent chatbot can answer common healthcare questions instantly.</p>
      </div>

      <div className="chatbot-container">
        <div className="chatbot-window" ref={windowRef}>
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-avatar">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="10" rx="3"/>
                <circle cx="8.5" cy="16" r="1.5" fill="currentColor"/>
                <circle cx="15.5" cy="16" r="1.5" fill="currentColor"/>
                <path d="M9 11V8a3 3 0 0 1 6 0v3"/>
                <path d="M12 3v2" strokeLinecap="round"/>
                <circle cx="12" cy="2.5" r="1" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <h4>HealthBot AI</h4>
              <span className="chatbot-status"><span className="status-dot" /> Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.sender}`}>
                <div className="msg-bubble">
                  <span dangerouslySetInnerHTML={{ __html: msg.html }} />
                  <div className="msg-time">{msg.time}</div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-message bot">
                <div className="msg-bubble">
                  <div className="typing-indicator"><span /><span /><span /></div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          <div className="chatbot-suggestions">
            {suggestions.map(s => (
              <button key={s.q} className="suggestion-chip" onClick={() => sendMessage(s.q)}>
                {s.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form className="chatbot-input" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your question..."
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
