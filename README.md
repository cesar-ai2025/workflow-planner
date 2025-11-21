# AI Workflow Planning Assistant

An interactive web application that helps you design and plan workflow automations using AI. Choose between GPT-5 Nano and Gemini 3 Pro to brainstorm, refine, and visualize your automation workflows with beautiful Mermaid diagrams.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.0-blue)
![Node](https://img.shields.io/badge/node-18+-green)

## ✨ Features

### 🤖 Dual AI Models
- **GPT-5 Nano**: Fast, cost-efficient responses for quick workflow planning
- **Gemini 3 Pro**: Advanced reasoning with high thinking level for complex automations

### 💬 Interactive Conversation
- AI asks clarifying questions about your systems and processes
- Thoughtful pushback to ensure complete workflow understanding
- Maintains full conversation context for coherent planning

### 📊 Visual Workflow Diagrams
- Automatic Mermaid.js diagram generation
- Beautiful, interactive flowcharts
- Real-time rendering with custom blue/orange theme

### 📝 Smart Explanations
- **Double Message Pattern**: Get both technical workflow and beginner-friendly explanation
- Markdown rendering with proper formatting (bold, bullets, headings)
- Explains design principles and efficiency considerations

### 🎨 Beautiful UI
- Modern gradient design with blue (#3B82F6) and orange (#F97316) accents
- Smooth animations and transitions
- Responsive design for mobile, tablet, and desktop
- Auto-scroll to latest messages

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- OpenAI API key (for GPT-5 Nano)
- Google Gemini API key (for Gemini 3)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/cesar-ai2025/workflow-planner.git
cd workflow-planner
```

2. **Set up the backend**
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
OPENAI_API_KEY=your-openai-api-key-here
GEMINI_API_KEY=your-gemini-api-key-here
PORT=3001
```

3. **Set up the frontend**
```bash
cd ../client
npm install
```

4. **Start the servers**

In one terminal (backend):
```bash
cd server
npm start
```

In another terminal (frontend):
```bash
cd client
npm run dev
```

5. **Open your browser**
```
http://localhost:5173
```

## 📖 Usage

### Creating a Workflow Plan

1. **Select Your AI Model**
   - Toggle between GPT-5 Nano (blue) and Gemini 3 (orange) at the top

2. **Describe Your Workflow**
   - Click a suggested prompt or type your own automation idea
   - Example: "Automate lead nurture and capture for real estate"

3. **Answer Clarifying Questions**
   - The AI will ask about your systems, APIs, and current process
   - Provide details or let the AI make reasonable assumptions

4. **Review the Workflow**
   - Get a technical workflow plan with Mermaid diagram
   - Receive a follow-up message with beginner-friendly explanation

5. **Iterate and Refine**
   - Request changes to the workflow
   - Ask for different approaches
   - Regenerate diagrams based on feedback

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Mermaid.js** - Diagram rendering
- **React Markdown** - Markdown formatting
- **Lucide React** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **OpenAI SDK** - GPT-5 Nano integration
- **Google Generative AI** - Gemini 3 integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## 📁 Project Structure

```
workflow-planner/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── components/          # UI Components
│   │   │   ├── ChatInterface.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── ModelSelector.jsx
│   │   │   ├── MermaidDiagram.jsx
│   │   │   └── InputBox.jsx
│   │   ├── services/
│   │   │   └── api.js           # Backend API calls
│   │   ├── hooks/
│   │   │   └── useChat.js       # Chat state management
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── server/                      # Node.js Backend
│   ├── src/
│   │   ├── routes/
│   │   │   └── chat.js          # Chat endpoints
│   │   ├── services/
│   │   │   ├── openai.js        # GPT-5 Nano integration
│   │   │   └── gemini.js        # Gemini 3 integration
│   │   ├── prompts/
│   │   │   ├── systemPrompt.js  # AI instructions
│   │   │   └── diagramPrompt.js # Diagram generation
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── LICENSE
└── README.md
```

## 🎯 Key Features Explained

### Double Message Pattern

When a workflow diagram is generated, you receive two messages:

1. **Technical Message**:
   - Detailed workflow description
   - Mermaid diagram visualization
   - Step-by-step process breakdown

2. **Explanation Message** (appears 800ms later):
   - Beginner-friendly explanation
   - Why the workflow is designed this way
   - n8n design principles being followed
   - Efficiency and maintainability benefits

### AI Model Comparison

| Feature | GPT-5 Nano | Gemini 3 Pro |
|---------|-----------|--------------|
| Speed | Very Fast | Fast |
| Cost | Most Efficient | Moderate |
| Reasoning | Good | Advanced |
| Context | 400K tokens | 1M tokens |
| Output | 128K max | 64K max |
| Best For | Quick plans, summarization | Complex workflows, deep reasoning |

### Conversation Context

- Maintains last 10-15 messages for context
- Supports multi-turn conversations
- Remembers user preferences and system details
- Allows iterative refinement

## 🔧 Configuration

### API Settings

**GPT-5 Nano** (`server/src/services/openai.js`):
```javascript
model: "gpt-5-nano"
max_completion_tokens: 5000
temperature: 0.7
```

**Gemini 3 Pro** (`server/src/services/gemini.js`):
```javascript
model: "gemini-3-pro-preview"
maxOutputTokens: 5000
temperature: 1.0
thinking_level: "high"  // For complex reasoning
```

### UI Customization

Colors are defined in `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#3B82F6',      // Blue
  accent: '#F97316',        // Orange
  dark: '#0F172A',          // Background
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Claude Code](https://claude.com/claude-code)
- Powered by OpenAI GPT-5 Nano and Google Gemini 3
- Diagram visualization by Mermaid.js
- UI inspired by modern AI chat interfaces

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**🤖 Generated with Claude Code**

Made with ❤️ for workflow automation enthusiasts
