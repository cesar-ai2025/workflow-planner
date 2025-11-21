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

    return {
      response: aiResponse,
      mermaidCode,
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
