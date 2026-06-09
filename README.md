# VECTR Website (MERN Stack)

A full-stack replica of [vectrfl.com](https://vectrfl.com) — industrial staffing platform with AI chat assistant.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, process steps, features, FAQ |
| `/industries` | Nuclear, Gas, Data Centers, Semiconductors |
| `/our-mission` | Operational Velocity mission page |
| `/request-crew` | Crew request form (saved to MongoDB) |
| `/apply` | Talent application form (saved to MongoDB) |

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS + React Router
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **AI:** OpenAI API (optional) with local fallback

## Setup

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Start MongoDB

Make sure MongoDB is running locally on `mongodb://127.0.0.1:27017`

### 3. Configure environment (optional)

Edit `server/.env`:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/vectr
OPENAI_API_KEY=sk-...   # optional — enables GPT-powered AI chat
```

### 4. Run development servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/crew-requests` | Submit crew request |
| POST | `/api/applications` | Submit job application |
| POST | `/api/ai/chat` | AI chat assistant |

## Features

- Responsive design matching VECTR brand aesthetic
- Interactive process stepper on homepage
- Expandable FAQ accordion
- Working forms with MongoDB persistence
- Floating AI chat widget (bottom-right)
- Dark footer with navigation cards
