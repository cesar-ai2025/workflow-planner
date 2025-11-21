const OpenAI = require('openai');
const { systemPrompt } = require('../prompts/systemPrompt');
const { createDiagramPrompt } = require('../prompts/diagramPrompt');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const processWithGPT5Nano = async (userMessage, conversationHistory, action) => {
  try {
    // Build messages array with full context
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      { role: 'user', content: userMessage }
    ];

    // If generating diagram, add diagram-specific instruction
    if (action === 'generate-diagram') {
      messages.push({
        role: 'system',
        content: createDiagramPrompt(conversationHistory)
      });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-5-nano',
      messages: messages,
      max_completion_tokens: 5000,
      temperature: 0.7,
    });

    const aiResponse = response.choices[0].message.content;

    // Extract Mermaid code if present
    let mermaidCode = null;
    const mermaidMatch = aiResponse.match(/```mermaid\n([\s\S]*?)```/);
    if (mermaidMatch) {
      mermaidCode = mermaidMatch[1].trim();
    }

    // Check if we generated a diagram - if so, create a follow-up friendly explanation
    let explanationResponse = null;
    if (mermaidCode) {
      const explanationMessages = [
        { role: 'system', content: systemPrompt },
        ...messages,
        { role: 'assistant', content: aiResponse },
        {
          role: 'system',
          content: `Now provide a second, separate message with a friendly, beginner-friendly explanation of this workflow design. Explain:

1. What the workflow does in simple terms
2. Why we designed it this way
3. Which n8n design principles we're following (from the system prompt)
4. What makes this approach efficient and maintainable

Keep it conversational and easy to understand, like you're explaining to a friend who's new to automation. Use bullet points and simple language. Start with "Here's why this workflow is designed this way..."`
        }
      ];

      const explanationResp = await openai.chat.completions.create({
        model: 'gpt-5-nano',
        messages: explanationMessages,
        max_completion_tokens: 1500,
        temperature: 0.8,
      });

      explanationResponse = explanationResp.choices[0].message.content;
    }

    return {
      response: aiResponse,
      mermaidCode,
      explanationResponse,
      metadata: {
        model: 'gpt-5-nano',
        tokens: response.usage?.total_tokens,
      },
    };
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(`GPT-5 Nano Error: ${error.message}`);
  }
};

module.exports = { processWithGPT5Nano };
