const express = require('express');
const router = express.Router();
const axios = require('axios');
const config = require('../config.json');

/**
 * POST /chatbot
 * Receives a message from the frontend and returns a Gemini AI response
 */
router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: 'Message is required' });
    }

    // Use a stable Gemini model for chat
    const geminiResponse = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${config.ai.geminiApiKey}`,
      {
        contents: [
          {
            parts: [{ text: message }]
          }
        ]
      }
    );

    // Extract the AI's reply
    const reply =
      geminiResponse.data.candidates?.[0]?.content?.parts?.[0]?.text
      || 'No response from Gemini';

    // Send it back to frontend
    res.json({ reply });

  } catch (error) {
    console.error('❌ Gemini error:', error.response?.data || error.message);
    res.status(500).json({ reply: 'Gemini API error 🤖' });
  }
});

module.exports = router;
