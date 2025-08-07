# Asim's Customer Support

A modern, full-stack React customer support chatbot with AI integration.

## Features

- **AI-Powered Support**: GPT-4 integration for intelligent responses
- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Full-Stack Architecture**: React frontend + Node.js/Express backend
- **Real-time Messaging**: Instant message delivery and typing indicators
- **Error Handling**: Robust error handling and user feedback
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 18 with hooks
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express
- OpenAI GPT-4 integration
- RESTful API design

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development servers**
   ```bash
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Start chatting with Asim's customer support bot
3. Try common support queries like:
   - "Where is my order?"
   - "I want to return an item"
   - "I have a billing question"
   - "I need technical help"

## API Endpoints

- `POST /api/support` - Send a support message
- `GET /api/health` - Health check endpoint

## Project Structure

```
chat-bot/
├── src/                   # React frontend
│   ├── components/        # React components
│   ├── App.js            # Main app component
│   └── index.js          # React entry point
├── server/               # Node.js backend
│   └── index.js         # Express server
└── package.json          # Dependencies and scripts
```

## Deployment

### Frontend
```bash
npm run build
```

### Backend
```bash
NODE_ENV=production npm start
```

Perfect for showcasing full-stack development skills with AI integration! 