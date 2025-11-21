# 🚀 Quick Start Guide

## Your Application is LIVE and READY!

Both servers are running and ready for testing.

---

## 📍 Access Points

### Frontend (Web Interface)
**URL:** http://localhost:5173

👉 **Open this URL in your browser right now!**

### Backend API
**URL:** http://localhost:3001
**Health Check:** http://localhost:3001/health

---

## ✅ What's Working

### 1. Dual AI Model Support
- ✅ GPT-5 Nano integration (OpenAI)
- ✅ Gemini 3 Pro integration (Google)
- ✅ Model selector toggle (blue for GPT, orange for Gemini)

### 2. Interactive Chat Interface
- ✅ Large centered text input box
- ✅ 6 suggested workflow prompts
- ✅ Real-time message display
- ✅ User/AI message bubbles with avatars

### 3. Conversation Management
- ✅ Full conversation history maintained
- ✅ Context preserved across messages
- ✅ Rolling window of last 10-15 messages sent to AI

### 4. AI Features
- ✅ System prompt with n8n workflow expertise
- ✅ Interactive questioning (1-2 rounds of clarification)
- ✅ Presumptive gap-filling with confirmation
- ✅ 5000 token max completion for both models

### 5. Mermaid Diagram Generation
- ✅ Automatic diagram generation when process is clear
- ✅ Inline rendering in chat
- ✅ Custom blue/orange theme for diagrams
- ✅ Diagram regeneration on feedback

### 6. UI/UX
- ✅ Blue (#3B82F6) and Orange (#F97316) color scheme
- ✅ Dark theme background
- ✅ Smooth animations
- ✅ Loading states
- ✅ Error handling with user-friendly messages
- ✅ Responsive design

---

## 🎯 How to Test

### Step 1: Open the Application
```
http://localhost:5173
```

### Step 2: Try These Test Scenarios

#### Test 1: Basic Workflow Planning
1. Click "Lead nurture and capture for real estate"
2. Answer the AI's clarifying questions
3. Wait for diagram generation

#### Test 2: Model Switching
1. Toggle between GPT-5 Nano and Gemini 3
2. Notice the button color changes
3. Send a message to test each model

#### Test 3: Interactive Refinement
1. Start a workflow conversation
2. After diagram appears, say: "Actually, can you add error handling?"
3. Watch it regenerate

#### Test 4: Custom Workflow
Type your own workflow idea:
```
I want to automate invoice processing for my accounting firm
```

---

## 📊 What to Look For

### Visual Elements
- **Header**: Model selector with toggle
- **Center**: Large prompt "What would you like to automate?"
- **Suggested Prompts**: 6 clickable suggestions
- **Messages**: User (right, blue) and AI (left, gray) bubbles
- **Diagrams**: Mermaid flowcharts inline with messages
- **Input Box**: Large textarea at bottom with send button

### Interaction Flow
1. **Initial State**: Welcome screen with suggestions
2. **User Input**: Type and send message
3. **Loading**: "Thinking..." animation
4. **AI Response**: Appears as chat bubble
5. **Clarification**: AI asks follow-up questions
6. **Diagram**: Generated when process is clear
7. **Iteration**: Can refine and regenerate

---

## 🔧 Technical Details

### API Keys Configured
- ✅ OpenAI: Configured in `/server/.env`
- ✅ Gemini: Configured in `/server/.env`

### Ports
- Frontend: **5173** (Vite dev server)
- Backend: **3001** (Express API)

### Model Settings

**GPT-5 Nano:**
```javascript
model: "gpt-5-nano"
max_tokens: 5000
temperature: 0.7
```

**Gemini 3 Pro:**
```javascript
model: "gemini-3-pro-preview"
max_output_tokens: 5000
temperature: 1.0
thinking_level: "high"
```

---

## 🐛 Debugging

### Check Server Status
```bash
# Backend
curl http://localhost:3001/health

# Frontend
curl http://localhost:5173
```

### View Logs
Backend logs are displayed in terminal where you ran `npm start`

### Common Issues

**Backend not responding:**
- Check if server is running on port 3001
- Verify API keys in `/server/.env`

**Frontend blank screen:**
- Open browser console (F12)
- Check for JavaScript errors
- Verify Vite is running on port 5173

**API errors:**
- Check server terminal for error messages
- Verify API key validity
- Check rate limits

---

## 🎨 Color Scheme Reference

**Primary Blue:**
- Default: #3B82F6
- Dark: #1E40AF

**Accent Orange:**
- Default: #F97316
- Dark: #EA580C

**Background:**
- Dark: #0F172A
- Light: #1E293B

---

## 📝 Sample Prompts to Try

1. "Build an automated customer onboarding workflow"
2. "Create a content approval pipeline for social media"
3. "Automate data sync between Salesforce and HubSpot"
4. "Design a support ticket routing system"
5. "Set up automated report generation"

---

## 🚦 Server Control

### Stop Servers
Press `Ctrl+C` in the terminal windows running the servers

### Restart Servers

**Backend:**
```bash
cd workflow-planner/server
npm start
```

**Frontend:**
```bash
cd workflow-planner/client
npm run dev
```

---

## ✨ Success Criteria Checklist

- [ ] Can open http://localhost:5173 in browser
- [ ] See welcome screen with "What would you like to automate?"
- [ ] Can click suggested prompts
- [ ] Can type custom messages
- [ ] AI responds with clarifying questions
- [ ] Can switch between GPT-5 Nano and Gemini 3
- [ ] Diagram generates after clear conversation
- [ ] Can provide feedback and regenerate diagram
- [ ] Loading states appear during API calls
- [ ] Error messages display if something fails

---

## 🎉 You're All Set!

**Open your browser now and start testing:**

👉 **http://localhost:5173**

Try creating a real workflow plan and see the AI in action! The system is fully functional and ready to demonstrate.

---

For detailed information, see `README.md`
