const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

// Support endpoint
app.post('/api/support', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    let response;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a helpful customer support representative for Asim's company. You should:
            - Be friendly, professional, and empathetic
            - Help with orders, returns, billing, technical issues, and account problems
            - Ask for order numbers when relevant
            - Provide clear, actionable steps
            - Keep responses concise but helpful
            - If you can't help, offer to connect with a human agent
            - Always maintain a helpful and positive tone
            - Represent Asim's company professionally`
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 300,
        temperature: 0.7,
      });

      response = completion.choices[0].message.content;
    } catch (aiError) {
      // Fallback response
      response = "Thank you for contacting Asim's Customer Support. I'm here to help you with orders, returns, billing, and technical issues. How can I assist you today?";
    }

    res.json({ response });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to process support request',
      details: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Asim\'s Customer Support Bot'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Asim's Customer Support Server running on port ${PORT}`);
}); 