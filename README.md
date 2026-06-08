# AI FAQ Assistant

A simple AI-powered FAQ Assistant built using the MERN Stack.

## Features

- Ask questions to AI
- Get instant AI-generated answers
- Save conversations to MongoDB
- View conversation history
- Search previous conversations
- Responsive UI
- Dark Mode Support

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### AI

- OpenRouter API

## Project Structure

```text
ai-faq-assistant/
│
├── frontend/
│
├── backend/
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/ai-faq-assistant.git
cd ai-faq-assistant
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start Backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Ask Question

```http
POST /api/chat/ask
```

### Get History

```http
GET /api/chat/history
```
