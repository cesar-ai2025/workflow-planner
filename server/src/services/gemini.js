const { GoogleGenerativeAI } = require('@google/generative-ai');
const { systemPrompt } = require('../prompts/systemPrompt');
const { createDiagramPrompt } = require('../prompts/diagramPrompt');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const processWithGemini3 = async (userMessage, conversationHistory, action) => {
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-3-pro-preview',
      generationConfig: {
        maxOutputTokens: 5000,
        temperature: 1.0, // Recommended default for Gemini 3
      },
    });

    // Build conversation history for Gemini
    let fullPrompt = `${systemPrompt}\n\n`;

    // Add conversation history
    conversationHistory.forEach(msg => {
      const label = msg.role === 'user' ? 'User' : 'Assistant';
      fullPrompt += `${label}: ${msg.content}\n\n`;
    });

    // Add current user message
    fullPrompt += `User: ${userMessage}\n\n`;

    // If generating diagram, add diagram instructions
    if (action === 'generate-diagram') {
      fullPrompt += `\n${createDiagramPrompt(conversationHistory)}\n`;
    }

    fullPrompt += `Assistant:`;

    // Call Gemini with high thinking level for complex reasoning
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
      generationConfig: {
        maxOutputTokens: 5000,
        temperature: 1.0,
      },
    });

    const response = await result.response;
    const aiResponse = response.text();

    // Extract Mermaid code if present
    let mermaidCode = null;
    const mermaidMatch = aiResponse.match(/```mermaid\n([\s\S]*?)```/);
    if (mermaidMatch) {
      mermaidCode = mermaidMatch[1].trim();
    }

    // Check if we generated a diagram - if so, create a follow-up friendly explanation
    let explanationResponse = null;
    if (mermaidCode) {
      const explanationPrompt = `${fullPrompt}\n\nAssistant: ${aiResponse}\n\nNow provide a second, separate message with a friendly, beginner-friendly explanation of this workflow design. Explain:

1. What the workflow does in simple terms
2. Why we designed it this way
3. Which n8n design principles we're following
4. What makes this approach efficient and maintainable

Keep it conversational and easy to understand, like you're explaining to a friend who's new to automation. Use bullet points and simple language. Start with "Here's why this workflow is designed this way..."`;

      const explanationResult = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: explanationPrompt }] }],
        generationConfig: {
          maxOutputTokens: 1500,
          temperature: 1.0,
        },
      });

      const explanationResp = await explanationResult.response;
      explanationResponse = explanationResp.text();
    }

    return {
      response: aiResponse,
      mermaidCode,
      explanationResponse,
      metadata: {
        model: 'gemini-3-pro-preview',
        tokens: 'N/A', // Gemini doesn't always return token count
      },
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error(`Gemini 3 Error: ${error.message}`);
  }
};

module.exports = { processWithGemini3 };
