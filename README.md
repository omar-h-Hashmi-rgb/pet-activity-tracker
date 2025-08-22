# 🐾 Pet Activity Tracker

A comprehensive mini-application for pet owners to log activities, monitor daily summaries, and receive AI-powered pet care assistance.

## Features

- **Activity Logging**: Track walks, meals, and medications with duration/quantity
- **Daily Summary**: Visual progress rings showing daily activity goals
- **AI Chatbot**: Context-aware pet care assistant powered by GroqCloud's Llama model
- **Smart Notifications**: Automatic walk reminders after 6 PM if no walks logged
- **Mobile-First Design**: Responsive UI optimized for mobile devices (max-width 480px)
- **Real-time Updates**: Instant form validation and live data synchronization

## Tech Stack

**Frontend:**
- React 18 with hooks
- CSS3 with mobile-first responsive design
- Axios for API communication

**Backend:**
- Node.js with Express
- MongoDB with Mongoose ODM
- GroqCloud API integration (llama-3.1-8b-instant)
- RESTful API design

**Key Dependencies:**
- `mongoose` - MongoDB object modeling
- `axios` - HTTP client
- `cors` - Cross-origin resource sharing
- `helmet` - Security middleware
- `dotenv` - Environment configuration

## Quick Start

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- GroqCloud API key

### Installation & Setup

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd pet-activity-tracker
npm run install-deps
```

2. **Environment Configuration:**

Backend `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pet-activity-tracker
GROQ_API_KEY=your_groq_api_key_here
NODE_ENV=development
```

Frontend `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

3. **Start development servers:**
```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000) concurrently.

## API Endpoints

### Activities
- `POST /api/activities` - Log new activity
- `GET /api/activities/summary` - Get today's summary
- `GET /api/activities` - Get all activities

### Chat
- `POST /api/chat` - Send message to AI assistant
- `GET /api/chat/history` - Get conversation history
- `DELETE /api/chat/history` - Clear chat history

## Design Decisions & Trade-offs

**Data Storage**: MongoDB chosen over in-memory storage for persistence and scalability, despite original requirements.

**AI Integration**: GroqCloud's fast inference enables real-time contextual responses while maintaining cost efficiency.

**Mobile-First**: Prioritized mobile UX with progressive enhancement for larger screens, ensuring 480px viewport optimization.

**State Management**: Used React hooks instead of Redux for simpler state management in this micro-app scope.

**Real-time Updates**: Polling-based updates chosen over WebSockets for simplicity, suitable for current scale.

**Accessibility**: Implemented WCAG guidelines with proper focus management, semantic HTML, and reduced motion support.

---

*Made with ❤️ for pet lovers*