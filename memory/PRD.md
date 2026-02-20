# AI & Machine Learning Course Landing Page - PRD

## Original Problem Statement
Create a landing page for an AI & Machine Learning course featuring syllabus, interactive preview, enrollment countdown, FAQ accordion, chatbot, and a clean modern responsive design.

## User Personas
- **Aspiring AI/ML Engineers**: Individuals looking to transition into AI/ML careers
- **Students**: College students wanting to learn AI/ML skills
- **Working Professionals**: People seeking career advancement in tech
- **Career Switchers**: Professionals from other fields looking to enter AI/ML

## Core Requirements
1. **Hero Section** - Compelling headline, CTA buttons, stats showcase
2. **Course Modules Section** - Interactive carousel with 8 modules
3. **Features Section** - 6 key course features
4. **Testimonials Section** - Success stories from graduates
5. **Enrollment Countdown** - 30-day countdown timer with urgency
6. **FAQ Section** - Accordion-style frequently asked questions
7. **AI Chatbot** - Mock chatbot for course queries (will be integrated with OpenAI GPT)
8. **Header & Footer** - Navigation and contact information
9. **Responsive Design** - Mobile-first, fully responsive
10. **Modern Design** - Tech-focused with blue accents, clean typography

## Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI components
- **Backend**: FastAPI (to be implemented)
- **Database**: MongoDB (to be implemented)
- **AI Integration**: OpenAI GPT-5.1 (pending implementation)

## What's Been Implemented (Phase 1 - Frontend with Mock Data)
**Date**: December 20, 2025

### ✅ Completed Features:
1. **Home Page** (`/app/frontend/src/pages/Home.jsx`)
   - Hero section with gradient text, CTA buttons, stats
   - Floating animation cards
   - Image from Unsplash

2. **Course Modules Carousel** (`/app/frontend/src/components/CourseModules.jsx`)
   - 8 interactive modules with navigation
   - Module details with topics list
   - Pagination dots and quick module grid
   - Smooth transitions

3. **Countdown Timer** (`/app/frontend/src/components/CountdownTimer.jsx`)
   - Real-time countdown (30 days)
   - Animated timer units
   - Call-to-action with urgency messaging

4. **FAQ Component** (`/app/frontend/src/components/FAQ.jsx`)
   - Shadcn accordion with 8 FAQs
   - Smooth expand/collapse animation
   - Additional help CTA section

5. **Chatbot Component** (`/app/frontend/src/components/Chatbot.jsx`)
   - Floating chatbot button
   - Chat window with message history
   - Mock responses based on keywords
   - Quick suggestion buttons
   - Typing indicator animation

6. **Header & Footer** (`/app/frontend/src/components/Header.jsx`, `Footer.jsx`)
   - Sticky header with smooth scroll navigation
   - Mobile-responsive hamburger menu
   - Footer with social links and contact info

7. **Features Section**
   - 6 feature cards with hover effects
   - Icons from lucide-react
   - Grid layout responsive design

8. **Testimonials Section**
   - 3 graduate testimonials with images
   - Star ratings
   - Card-based design

9. **Mock Data** (`/app/frontend/src/utils/mock.js`)
   - Course modules data
   - FAQs
   - Testimonials
   - Features
   - Stats
   - Mock chatbot responses

### 🎨 Design Implementation:
- Tech-focused blue accent colors (#3B82F6)
- Clean, modern typography
- Ample whitespace and spacing
- Hover effects and micro-animations
- Smooth scrolling behavior
- Custom scrollbar styling
- Floating animation for hero cards
- Responsive grid layouts

### 📦 Components Used:
- Shadcn UI: Accordion, Button, Card, Input, ScrollArea
- Lucide React: 30+ icons
- React Router: Navigation

## Prioritized Backlog

### P0 Features (Next Phase - Backend Integration)
1. **OpenAI GPT Chatbot Integration**
   - Backend endpoint for chat
   - Session management
   - Context-aware responses
   - Chat history storage in MongoDB

2. **Enrollment Form & Database**
   - User enrollment form
   - MongoDB schema for users
   - Email validation
   - Payment integration placeholder

3. **Admin Dashboard** (Optional)
   - View enrollments
   - Manage course content
   - Analytics

### P1 Features (Enhancements)
1. Video preview modal for "Watch Demo" button
2. Course syllabus PDF download
3. Email newsletter signup
4. Social sharing functionality
5. Blog integration
6. Live chat support

### P2 Features (Future)
1. User authentication
2. Course progress tracking
3. Payment gateway integration (Stripe/Razorpay)
4. Certificate generation
5. Student dashboard
6. Discussion forums

## Next Tasks
1. **User Decision**: Do you want to proceed with backend integration for chatbot?
2. Test chatbot mock functionality thoroughly
3. Implement OpenAI GPT integration for intelligent responses
4. Create MongoDB schemas for users and chat history
5. Build API endpoints for chat and enrollment

## API Contracts (To Be Implemented)

### Chatbot API
```
POST /api/chat
Request: {
  "message": "string",
  "session_id": "string"
}
Response: {
  "response": "string",
  "timestamp": "datetime"
}
```

### Enrollment API
```
POST /api/enroll
Request: {
  "name": "string",
  "email": "string",
  "phone": "string",
  "course": "string"
}
Response: {
  "success": boolean,
  "enrollment_id": "string"
}
```

## Notes
- All frontend currently uses mock data for demonstration
- Chatbot responses are keyword-based (not AI-powered yet)
- Ready for OpenAI GPT integration (playbook received)
- Need EMERGENT_LLM_KEY or user's OpenAI API key for chatbot
- Backend development pending user confirmation
