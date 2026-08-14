# CS 4780 Tutor — AI Learning Assistant & Revision Dashboard

A specialized frontend learning platform built for CS 4780 (Machine Learning for Engineers). It is designed to move beyond the constraints of a generic single-column chat interface, transforming lectures into interactive learning pathways with contextual feedback, visual aids, and progress tracking.

---

## 🚀 Setup in Under 5 Minutes

This prototype is built using plain HTML, Vanilla CSS, and native ES modules (JavaScript) with **no build steps or npm installations required**. 

### 1. Start a Local Server
Because browsers block ES module imports over the `file://` protocol, you must run the application through a local static server. Run one of the following commands in the project root:

Using **Node (npx)**:
```bash
npx serve .
```

Or using **Python**:
```bash
python -m http.server 8000
```

### 2. Open in your Browser
Navigate to the local address printed by your server (e.g., `http://localhost:3000` or `http://localhost:8000`).

*Note: For the best experience, use a modern browser (Chrome or Edge). The provided `mock-stream.mjs` utilizes native JSON imports (`with { type: 'json' }`), which are fully supported in current Chromium-based browsers.*

---

## 🛠️ What We Built & Why

### 1. Two-Screen Navigation (Tutor vs. Revision)
- **Why:** The traditional chat box flattens learning history chronologically, making it hard to track mastery. We split the UI into two distinct workspaces:
  - **Tutor:** A clean, focused interface dedicated to chatting with the AI Tutor. The composer, message log, and suggestions occupy full vertical space.
  - **Revision:** A structured dashboard aggregating overall course progress, topic completion, and slide-level mastery.

### 2. Context-Aware AI Chat & Smart Composer
- **Single-Button Composer:** Unified Send and Stop states. When typing, it is a dark Send button. When the AI is streaming a response, it changes to a solid red stop circle containing a square (■) stop icon that instantly cancels the stream.
- **AI Tutor Branding:** A prominent "✦ AI Tutor" badge is displayed in the empty state to ensure students know they are interacting with an assistant rather than a live professor.
- **Past Chats Drawer:** Features a drawer that lets students save their current chat history using a **New Chat** button and load previous conversations or switch between default profiles (e.g., Ana, Ben).

### 3. Slide-by-Slide Mastery & Understanding Quizzes
- **Interactive Quizzes:** Clicking a citation opens a slide panel where the student can see slide contents, visualizations, and take a 3-question multiple-choice quiz to test their understanding. Alternatively, they can click "Skip & Mark as Understood" to mark it green.
- **Adaptive Explanations:** Based on quiz performance, the AI provides feedback:
  - **Green (3/3):** An encouraging recap of key concepts.
  - **Yellow (2/3):** A simplified re-explanation with a concrete example and a follow-up thinking prompt.
  - **Red (0-1/3):** Back-to-basics analogy, step-by-step breakdown, and supportive guiding question.

### 4. Topic Progress & Slide Details
- **Mastery Representation:** The Revision screen visualizes progress as horizontal topic progress bars. Below it, individual slides are represented as interactive dots colored by understanding level (Green/Yellow/Red) or visited state.
- **Sticky Topic Toggle:** Tapping a topic segment highlights it and toggles its slide dots. Selecting a different topic automatically collapses the previous one. The topic-specific chat suggestions on the Tutor screen stay synchronized with the active selection.

### 5. Theme-Aware Inline SVG Visualizations
- Detailed, custom, responsive inline SVGs render automatically on complex slides (e.g., logistic S-curves, outlier influence plots, ReLU paths, neural network layers, bias-variance targets). These diagrams adapt dynamically to both light and dark modes.

---

## 🚫 Deliberately Left Out

- **Real Database/Backend:** As this is a frontend-focused prototype, all state (understanding scores, active chat sessions, custom inputs) is managed in-memory and in state objects. This keeps the application fast and simple to evaluate.
- **Manual Slide Browsing Sidebar:** To stay aligned with the concept of "tracing back to a source", slide contents can only be accessed by clicking citations in the chat history or clicking the progress dots on the Revision tab. This ensures the study journey remains grounded in conversation.

---

## ⚠️ Limitations & Known Issues

- **Static JSON Imports:** The provided mock stream file relies on standard JSON module import syntax (`with { type: 'json' }`), which may fail on older browsers or non-Chromium environments (e.g., legacy Firefox versions) without polyfills.
- **Keyword-Matched Mock Streaming:** Because there is no real LLM backend, free-text inputs in the chat box are matched against the predefined scenarios using normalized keyword comparison. Unrecognized queries fall back to a polite fallback prompt redirecting the user to the suggested chips.
- **Persistent Storage Reset:** In-memory session tracking means reloading or hard-refreshing the browser window clears the saved chat history drawer and resets the student's progress scores.
