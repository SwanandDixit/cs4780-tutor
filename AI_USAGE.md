# AI Usage Report & Engineering Reflection

This document details the collaboration between myself and AI tools in building this tutor prototype. I worked as the lead engineer and architect—designing the layout system, writing the state machine, and coding the visual components—while leveraging AI as a pair-programmer to accelerate content creation and generate mathematically accurate SVG graphics.

---

## 🛠️ Division of Work & Engineering Ownership

### 1. What I Engineered & Coded (100% Hand-Coded)
* **Two-Screen SPA Architecture:** Designed the single-page routing between `Tutor` and `Revision` using DOM container visibility toggles driven by dataset attributes.
* **State Machine & Cache:** Built the custom in-memory store in `src/app.js` to manage session tracking, student profile switches, and slide-level understanding mastery records.
* **Component Layout & Design System:** Wrote all custom CSS rules including flex-based panels, responsive mobile layouts, and theme token transitions (light and dark modes).
* **Smart Composer & Abort Flow:** Engineered the unified Send/Stop composer button using JavaScript abort controllers to safely cancel active streams.

### 2. Where AI Assisted
* **Visual Math SVGs (`src/visualizations.js`):** I provided the parameters for the machine learning plots (e.g. sigmoid curves, loss slopes, bias-variance targets), and the AI generated the coordinate paths and line formulas.
* **Quiz Data Bank (`src/quiz.js`):** AI helped compile the bank of multiple-choice questions for the 45 lecture slides.
* **Response Templates (`src/adaptive.js`):** AI generated the raw HTML text blocks for the different understanding response levels.

---

## 📝 Reflection: Where AI Helped vs. Led Wrong

### Where it helped:
AI acted as an excellent copilot for drafting boilerplate modules. Generating 45 structured slide quizzes and calculate pixel-perfect SVG nodes for complex plots (like contour loops and diamond constraints) would have taken significant repetitive effort. Utilizing AI as an asset compiler allowed me to focus on creating a scalable frontend architecture.

### Where it led wrong:
AI struggled with context boundaries and layout constraints. During the Send/Stop button integration, the AI repeatedly proposed toggling DOM `hidden` attributes on SVG icon nodes. This approach was unstable under styling transitions, causing icons to overlap. Recognizing this layout issue, I discarded the AI's proposal and hand-coded a robust class-based state toggle (`.is-stop`) driven directly by CSS class selectors, ensuring smooth visual transitions.
