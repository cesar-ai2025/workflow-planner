const express = require('express');
const { processWithGPT5Nano } = require('../services/openai');
const { processWithGemini3 } = require('../services/gemini');

const router = express.Router();

router.post('/chat', async (req, res) => {
  try {
    const { message, conversationHistory, model, action } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!model || !['gpt-5-nano', 'gemini-3'].includes(model)) {
      return res.status(400).json({ error: 'Invalid model specified' });
    }

    // Route to appropriate model
    let result;
    if (model === 'gpt-5-nano') {
      result = await processWithGPT5Nano(
        message,
        conversationHistory || [],
        action || 'chat'
      );
    } else {
      result = await processWithGemini3(
        message,
        conversationHistory || [],
        action || 'chat'
      );
    }

    res.json(result);
  } catch (error) {
    console.error('Chat endpoint error:', error);
    res.status(500).json({
      error: error.message || 'Internal server error',
    });
  }
});

module.exports = router;
