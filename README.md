# 🏥 HealthBridge — Mini Healthcare Support Web App

> **Connecting Care, Empowering Lives**

A concept-level healthcare support platform designed for NGOs and community health organizations. Built as a single-page React application with an AI-powered FAQ chatbot and automated form processing.

---

## 🛠️ Tech Stack

| Layer        | Technology                          |
| ------------ | ----------------------------------- |
| **Frontend** | React 19 (Vite)                     |
| **Styling**  | Vanilla CSS (custom design system)  |
| **Deployment**  | Vercel                           |
| **Language** | JavaScript (ES2022+)                |
| **Build**    | Vite 8                              |
| **Fonts**    | Google Fonts (Inter, Plus Jakarta Sans) |
| **Icons**    | Inline SVG (no external libraries)  |

No backend, databases, or third-party UI libraries — the entire app runs client-side with zero external dependencies beyond React.

---

## 🤖 AI / Automation Idea

### 1. AI FAQ Chatbot (`HealthBot`)

An intelligent, keyword-matching chatbot embedded directly in the app that provides **instant answers** to common healthcare questions — available 24/7.

- **7-topic knowledge base** covering: services, volunteering, working hours, doctor contact, costs, privacy, and emergency guidance.
- **Typing indicator** simulates real AI response latency for a natural chat feel.
- **Quick-suggestion chips** let users ask frequent questions with one click.
- **Graceful fallback** — unrecognized queries receive a helpful list of available topics.

> **Future scope:** Replace the keyword-matching engine with a real LLM API (e.g., OpenAI, Google Gemini) for truly conversational, context-aware responses.

### 2. Auto-Response Data Summary

When any form is submitted, the system instantly generates:

- A **unique reference ID** (e.g., `HB-20260404-A3X9F2`)
- A **timestamped data summary** of the submission
- A **simulated auto-confirmation email** notification

This demonstrates how automation can eliminate manual acknowledgment workflows — every submission gets an immediate, structured response.

---

## 🏢 NGO Use-Case

**HealthBridge** is designed for **healthcare NGOs, community clinics, and volunteer-driven health organizations** that need:

### Patient Support Intake
Rural and underserved communities often lack digitized intake systems. HealthBridge provides a simple, mobile-friendly form where patients can describe their needs and urgency level — replacing paper forms and phone calls.

### Volunteer Coordination
NGOs rely heavily on volunteers but struggle with registration and matching. The volunteer form captures availability and skills, enabling organizations to efficiently assign volunteers to initiatives.

### 24/7 Information Access
Community health workers and patients frequently need answers outside office hours. The AI chatbot provides instant responses about services, hours, costs, and emergency protocols — reducing the burden on staff.

### Automated Acknowledgment
Many NGOs lose trust when submissions go unacknowledged for days. The auto-response system ensures every person who reaches out receives an immediate confirmation with a trackable reference ID.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
src/
├── main.jsx                  # App entry point
├── App.jsx                   # Root component (scroll state)
├── index.css                 # Global design system & variables
├── App.css                   # App-level styles
└── components/
    ├── Navbar.jsx / .css     # Fixed navbar with mobile toggle
    ├── Hero.jsx / .css       # Hero section with animated counters
    ├── Features.jsx / .css   # Feature cards with scroll-reveal
    ├── Forms.jsx / .css      # Multi-tab forms + validation + modal
    ├── Chatbot.jsx / .css    # AI FAQ chatbot with knowledge base
    └── Footer.jsx / .css     # Footer with links
```

---

## 📄 License

Built for educational / assignment purposes. Free to use and modify.
