/**
 * app.js
 * ────────────────────────────────────────────────────────────────────────
 * Wires everything together: loads the data, renders the chat and the
 * coverage bar, streams answers via the mock endpoint, handles the
 * citation → slide panel drill-down, runs quizzes, shows adaptive
 * responses, and tracks per-slide understanding levels.
 *
 * State lives in one plain object (`state`). Every mutation is followed
 * by a targeted re-paint of just the DOM that changed — see paintMessage()
 * for messages and updateCoverageBar() for the coverage strip.
 */

import { streamResponse, listScenarios, getScenario } from '../data/mock-stream.mjs'
import { loadLectures, getSlide, weekFromLabel, computeCoverage, collectCitations, WEEK_LABELS } from './lectures.js'
import { renderRichText, highlightCodeBlocks } from './richtext.js'
import { createConfidenceStore, LEVELS } from './confidence.js'
import { createUnderstandingStore } from './understanding.js'
import { getQuizForSlide, scoreQuiz } from './quiz.js'
import { getAdaptiveResponse } from './adaptive.js'
import { getVisualization } from './visualizations.js'

const LEVEL_META = {
  solid: { label: 'Solid', symbol: '●' },
  shaky: { label: 'Shaky', symbol: '◐' },
  lost:  { label: 'Lost',  symbol: '○' },
}

const UNDERSTAND_META = {
  green:  { emoji: '🟢', label: 'Understood',         badgeClass: 'badge-green' },
  yellow: { emoji: '🟡', label: 'Partially Understood', badgeClass: 'badge-yellow' },
  red:    { emoji: '🔴', label: 'Needs Review',        badgeClass: 'badge-red' },
}

// ── Context-aware suggestions per topic ─────────────────────────────────
const TOPIC_SUGGESTIONS = {
  1: [ // Linear Models
    'What is the difference between supervised and unsupervised learning?',
    'Why is the sigmoid derivative at most 0.25?',
    'Show me how gradient descent is implemented.',
  ],
  2: [ // Gradient Descent
    'Show me how gradient descent is implemented.',
    'Explain everything about backpropagation.',
    'Why is the sigmoid derivative at most 0.25?',
  ],
  3: [ // Regularization
    'Compare the regularization techniques we covered.',
    'What is the difference between supervised and unsupervised learning?',
    'Summarise the whole course so far.',
  ],
}

// ── DOM refs ──────────────────────────────────────────────────────────────
const appEl              = document.getElementById('app')
const chatEl             = document.getElementById('chat')
const suggestionsEl      = document.getElementById('suggestions')
const inputEl            = document.getElementById('composer-input')
const composerBtn        = document.getElementById('composer-btn')
const composerIconSend   = document.getElementById('composer-icon-send')
const composerIconStop   = document.getElementById('composer-icon-stop')
const coverageTotalEl    = document.getElementById('coverage-total')
const segmentsEl         = document.getElementById('coverage-segments')
const detailEl           = document.getElementById('coverage-detail')
const switchBtn          = null // removed — Past Chats drawer handles profile switching
const panelEl            = document.getElementById('slide-panel')
const backdropEl         = document.getElementById('slide-panel-backdrop')
const panelLectureEl     = document.getElementById('slide-panel-lecture')
const panelPositionEl    = document.getElementById('slide-panel-position')
const panelBodyEl        = document.getElementById('slide-panel-body')
const panelCloseBtn      = document.getElementById('slide-panel-close')
const panelPrevBtn       = document.getElementById('slide-panel-prev')
const panelNextBtn       = document.getElementById('slide-panel-next')
const suggestionsLabelEl = document.getElementById('suggestions-label')
const themeToggleBtn     = document.getElementById('theme-toggle')
const themeIconSun       = document.getElementById('theme-icon-sun')
const themeIconMoon      = document.getElementById('theme-icon-moon')
const hljsLight          = document.getElementById('hljs-theme-light')
const hljsDark           = document.getElementById('hljs-theme-dark')
const brandCodeEl        = document.getElementById('brand-code')
const brandTitleEl       = document.getElementById('brand-title')
const studentBadgeEl     = document.getElementById('student-badge')
const overallProgressCount = document.getElementById('overall-progress-count')
const overallFillGreen   = document.getElementById('overall-fill-green')
const overallFillYellow  = document.getElementById('overall-fill-yellow')
const overallFillRed     = document.getElementById('overall-fill-red')
// Screen nav
const navTutorBtn        = document.getElementById('nav-tutor')
const navRevisionBtn     = document.getElementById('nav-revision')
// Tutor actions
const newChatBtn         = document.getElementById('new-chat-btn')
const pastChatsTrigger   = document.getElementById('past-chats-btn')
// Past chats drawer
const pastChatsDrawerEl  = document.getElementById('past-chats-drawer')
const pastChatsBackdrop  = document.getElementById('past-chats-backdrop')
const pastChatsCloseEl   = document.getElementById('past-chats-close')
const pastChatsListEl    = document.getElementById('past-chats-list')

// ── State ───────────────────────────────────────────────────────────────
const state = {
  lecturesByWeek: {},
  profiles: {},
  activeProfileKey: null,
  course: null,
  student: null,
  messages: [],
  isStreaming: false,
  currentController: null,
  userAborted: false,
  selectedWeek: null,
  detailOpen: false,   // whether the slide-detail panel is expanded
  currentScreen: 'tutor',
  chatSessions: [],
  confidence: createConfidenceStore(),
  understanding: createUnderstandingStore(),
  theme: 'light',
  panelWeek: null,
  panelSlide: null,
  quizState: null,
}

const messageEls = new Map()
let idCounter = 0
const uid = () => `m${idCounter++}`

// ── Small utilities ─────────────────────────────────────────────────────
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function normalizePrompt(s) {
  return s.trim().toLowerCase().replace(/[?.!]+$/g, '').replace(/\s+/g, ' ')
}

function isNearBottom() {
  return chatEl.scrollHeight - chatEl.scrollTop - chatEl.clientHeight < 96
}

function scrollChatToBottom() {
  chatEl.scrollTop = chatEl.scrollHeight
}

// ── Message painting ────────────────────────────────────────────────────
function paintMessage(el, msg) {
  el.dataset.status = msg.status

  if (msg.role === 'user') {
    const body = document.createElement('div')
    body.className = 'msg-body'
    body.textContent = msg.text
    el.replaceChildren(body)
    return
  }

  if (msg.role === 'note') {
    el.innerHTML = `<div class="msg-body msg-note">${escapeHtml(msg.text)}</div>`
    return
  }

  // assistant
  let bodyHtml
  if (msg.status === 'streaming' && msg.text === '') {
    bodyHtml = `<div class="thinking" role="status" aria-label="Thinking"><span></span><span></span><span></span></div>`
  } else {
    bodyHtml = renderRichText(msg.text)
  }

  let extra = ''
  if (msg.status === 'error') {
    extra += `
      <div class="msg-error">
        <span class="msg-error-text">⚠ ${escapeHtml(msg.errorText || 'The connection to the tutor was lost.')}</span>
        <button class="retry-btn" data-retry="${msg.id}">Retry</button>
      </div>`
  }
  if (msg.status === 'stopped') {
    extra += `<div class="msg-stopped">Stopped</div>`
  }

  let citationsHtml = ''
  if (msg.status === 'done' && msg.citations && msg.citations.length) {
    citationsHtml = `<div class="msg-citations">${msg.citations.map((c) => {
      const week = weekFromLabel(c.lecture)
      return `<button class="citation-chip week-${week}" data-week="${week}" data-slide="${c.slide}">
        <span class="chip-dot"></span>Week ${week} · Slide ${c.slide}
      </button>`
    }).join('')}</div>`
  }

  el.innerHTML = `
    <div class="msg-avatar" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11V20H5.5C4.7 20 4 19.3 4 18.5V5.5Z" stroke="currentColor" stroke-width="1.6"/><path d="M20 5.5C20 4.7 19.3 4 18.5 4H13V20H18.5C19.3 20 20 19.3 20 18.5V5.5Z" stroke="currentColor" stroke-width="1.6"/></svg>
    </div>
    <div class="msg-column">
      <div class="msg-body">${bodyHtml}</div>${extra}${citationsHtml}
    </div>`
  highlightCodeBlocks(el)
}

function appendMessageNode(msg, { forceScroll = false } = {}) {
  const wasNear = isNearBottom()
  const el = document.createElement('div')
  el.className = `msg msg-${msg.role}`
  el.dataset.id = msg.id
  chatEl.appendChild(el)
  messageEls.set(msg.id, el)
  paintMessage(el, msg)
  if (forceScroll || wasNear) scrollChatToBottom()
  return el
}

function updateMessageNode(msg) {
  const el = messageEls.get(msg.id)
  if (!el) return
  const wasNear = isNearBottom()
  paintMessage(el, msg)
  if (wasNear) scrollChatToBottom()
}

// ── Streaming ───────────────────────────────────────────────────────────
function setStreaming(on) {
  state.isStreaming = on
  inputEl.disabled = on
  suggestionsEl.classList.toggle('disabled', on)

  // Toggle between Send and Stop via CSS class — no direct hidden attr manipulation
  composerBtn.classList.toggle('is-stop', on)
  composerBtn.setAttribute('aria-label', on ? 'Stop response' : 'Send message')
  composerBtn.title = on ? 'Stop response' : ''
  if (!on) inputEl.focus()
}

async function runStream(assistantMsg) {
  setStreaming(true)
  state.userAborted = false
  const controller = new AbortController()
  state.currentController = controller

  try {
    for await (const chunk of streamResponse(assistantMsg.scenarioId, { signal: controller.signal })) {
      assistantMsg.text += chunk
      updateMessageNode(assistantMsg)
    }
    if (state.userAborted) {
      assistantMsg.status = 'stopped'
    } else {
      const scenario = getScenario(assistantMsg.scenarioId)
      assistantMsg.citations = scenario.citations || []
      assistantMsg.status = 'done'
    }
  } catch (err) {
    assistantMsg.status = 'error'
    assistantMsg.errorText = err?.message || 'Something went wrong.'
  } finally {
    setStreaming(false)
    state.currentController = null
    updateMessageNode(assistantMsg)
    updateCoverageBar()
    renderSuggestions()
  }
}

function sendScenario(scenarioId, promptText) {
  if (state.isStreaming) return

  const userMsg = { id: uid(), role: 'user', text: promptText, citations: [], status: 'done' }
  state.messages.push(userMsg)
  appendMessageNode(userMsg, { forceScroll: true })

  const assistantMsg = { id: uid(), role: 'assistant', text: '', citations: [], status: 'streaming', scenarioId }
  state.messages.push(assistantMsg)
  appendMessageNode(assistantMsg, { forceScroll: true })

  runStream(assistantMsg)
}

function retryMessage(id) {
  if (state.isStreaming) return
  const msg = state.messages.find((m) => m.id === id)
  if (!msg) return
  msg.text = ''
  msg.citations = []
  msg.status = 'streaming'
  msg.errorText = undefined
  updateMessageNode(msg)
  runStream(msg)
}

function rateMessage(id, level) {
  const msg = state.messages.find((m) => m.id === id)
  if (!msg || !msg.citations?.length) return
  const resolved = msg.citations.map((c) => ({ week: weekFromLabel(c.lecture), slide: c.slide }))
  state.confidence.rate(resolved, level)
  msg.ratedAs = level
  updateMessageNode(msg)
  updateCoverageBar()
}

// ── Free-text input ─────────────────────────────────────────────────────
function matchScenario(text) {
  const norm = normalizePrompt(text)
  return listScenarios().find((s) => normalizePrompt(s.prompt) === norm) || null
}

function handleSubmit() {
  const text = inputEl.value.trim()
  if (!text || state.isStreaming) return
  inputEl.value = ''

  const match = matchScenario(text)
  if (match) {
    sendScenario(match.id, text)
    return
  }

  const userMsg = { id: uid(), role: 'user', text, citations: [], status: 'done' }
  state.messages.push(userMsg)
  appendMessageNode(userMsg, { forceScroll: true })

  const noteMsg = {
    id: uid(),
    role: 'note',
    text: 'I can only answer questions from the course materials in this demo — try one of the suggestions above.',
    citations: [],
    status: 'done',
  }
  state.messages.push(noteMsg)
  appendMessageNode(noteMsg, { forceScroll: true })
}

// ── Suggestions (context-aware) ─────────────────────────────────────────
/** Priority: explicitly selected topic > open slide panel > last citation. */
function getFocusWeek() {
  if (state.selectedWeek)  return state.selectedWeek
  if (state.panelWeek)     return state.panelWeek
  for (let i = state.messages.length - 1; i >= 0; i--) {
    const m = state.messages[i]
    if (m.role === 'assistant' && m.status === 'done' && m.citations?.length) {
      return weekFromLabel(m.citations[m.citations.length - 1].lecture)
    }
  }
  return null
}

function renderSuggestions() {
  const focusWeek = getFocusWeek()

  // Context-aware: when a topic is in focus, show topic-specific suggestions first
  if (focusWeek && TOPIC_SUGGESTIONS[focusWeek]) {
    const topicPrompts = TOPIC_SUGGESTIONS[focusWeek]
    const allScenarios = listScenarios()

    // Match topic prompts to scenario IDs (or show as free-text chips)
    const chips = topicPrompts.map(prompt => {
      const scenario = allScenarios.find(s => normalizePrompt(s.prompt) === normalizePrompt(prompt))
      return { prompt, scenarioId: scenario?.id || null }
    })

    // Add remaining scenarios not already shown
    const shownPrompts = new Set(topicPrompts.map(p => normalizePrompt(p)))
    for (const s of allScenarios) {
      if (!shownPrompts.has(normalizePrompt(s.prompt))) {
        chips.push({ prompt: s.prompt, scenarioId: s.id })
      }
    }

    suggestionsLabelEl.textContent = `Questions about ${WEEK_LABELS[focusWeek]}`
    suggestionsLabelEl.hidden = false
    suggestionsEl.innerHTML = chips.map(c =>
      `<button class="suggestion-chip" ${c.scenarioId ? `data-scenario="${c.scenarioId}"` : `data-prompt="${escapeHtml(c.prompt)}"`}>${escapeHtml(c.prompt)}</button>`
    ).join('')
    return
  }

  // Default: show all scenarios sorted by week
  const scenarios = listScenarios().map((s, i) => {
    const full = getScenario(s.id)
    const week = full.citations?.[0] ? weekFromLabel(full.citations[0].lecture) : null
    return { ...s, week, i }
  })

  suggestionsLabelEl.hidden = true
  suggestionsEl.innerHTML = scenarios.map(
    (s) => `<button class="suggestion-chip" data-scenario="${s.id}">${escapeHtml(s.prompt)}</button>`
  ).join('')
}

// ── Coverage bar & overall progress ────────────────────────────────────
function updateCoverageBar() {
  // --- Overall progress bar ---
  const prog = state.understanding.getOverallProgress()
  const total = prog.total
  const greenPct  = (prog.green  / total * 100).toFixed(1)
  const yellowPct = (prog.yellow / total * 100).toFixed(1)
  const redPct    = (prog.red    / total * 100).toFixed(1)
  overallFillGreen.style.width  = `${greenPct}%`
  overallFillYellow.style.width = `${yellowPct}%`
  overallFillRed.style.width    = `${redPct}%`
  overallProgressCount.textContent = `${prog.visited}/${total} slides visited`

  // --- Per-topic coverage (based on chat citations, same as before) ---
  const covered = computeCoverage(collectCitations(state.messages))
  const chatTotal = covered[1].size + covered[2].size + covered[3].size
  coverageTotalEl.textContent = `${chatTotal}/45 discussed`

  segmentsEl.innerHTML = [1, 2, 3].map((week) => {
    const summary   = state.understanding.getWeekSummary(week)
    const assessed  = summary.green + summary.yellow + summary.red
    const pct       = Math.round((assessed / 15) * 100)
    const isActive  = state.selectedWeek === week
    return `
      <button
        class="coverage-segment week-${week}${isActive ? ' active' : ''}"
        data-week="${week}"
        aria-pressed="${isActive}"
      >
        <div class="segment-top">
          <span class="segment-label">${WEEK_LABELS[week]}</span>
          <span class="segment-count">${assessed}/15</span>
        </div>
        <div class="segment-track"><div class="segment-fill" style="width:${pct}%"></div></div>
      </button>`
  }).join('')

  if (state.selectedWeek && state.detailOpen) {
    const week = state.selectedWeek
    const coveredSet = covered[week]
    detailEl.hidden = false
    detailEl.innerHTML = `
      <div class="detail-title">${WEEK_LABELS[week]} — slide-by-slide understanding</div>
      <div class="detail-dots">
        ${Array.from({ length: 15 }, (_, i) => i + 1).map((n) => {
          const level   = state.understanding.getLevel(week, n)
          const visited = state.understanding.isVisited(week, n)
          const chatSeen = coveredSet.has(n)

          let dotClass = 'uncovered'
          let levelClass = ''
          let titleText = `Not visited — open slide ${n}`

          if (level) {
            dotClass   = 'covered'
            levelClass = `level-${level}`
            const meta = UNDERSTAND_META[level]
            titleText  = `${meta.emoji} ${meta.label} — open slide ${n}`
          } else if (visited || chatSeen) {
            dotClass   = 'visited-only'
            titleText  = `Visited, quiz not taken — open slide ${n}`
          }

          return `
            <button
              class="detail-dot ${dotClass} ${levelClass}"
              data-week="${week}" data-slide="${n}"
              title="${titleText}"
            >${n}</button>`
        }).join('')}
      </div>
      <div class="understanding-legend">
        <span><span class="uleg-dot uleg-green"></span>Understood</span>
        <span><span class="uleg-dot uleg-yellow"></span>Partially</span>
        <span><span class="uleg-dot uleg-red"></span>Needs Review</span>
        <span><span class="uleg-dot uleg-visited"></span>Visited</span>
        <span><span class="uleg-dot uleg-unvisited"></span>Not visited</span>
      </div>`
  } else {
    detailEl.hidden = true
    detailEl.innerHTML = ''
  }
}

// ── Slide panel ─────────────────────────────────────────────────────────
function renderSlidePanelBody(week, slideNumber) {
  const lecture = state.lecturesByWeek[week]
  const slide   = getSlide(state.lecturesByWeek, week, slideNumber)

  if (!slide) {
    panelBodyEl.innerHTML = `<p class="panel-missing">This slide isn't in the uploaded materials.</p>`
    return
  }

  let html = `<h3 class="panel-slide-title">${escapeHtml(slide.title || '')}</h3>`

  // Understanding badge if already assessed
  const existingLevel = state.understanding.getLevel(week, slideNumber)
  if (existingLevel) {
    const meta = UNDERSTAND_META[existingLevel]
    html += `<span class="slide-status-badge ${meta.badgeClass}">${meta.emoji} ${meta.label}</span>`
  }

  // Visualization (if available for this slide)
  const viz = getVisualization(week, slideNumber)
  if (viz) {
    html += `<div class="slide-viz-container">
      <span class="slide-viz-label">Visualization</span>
      ${viz}
    </div>`
  }

  if (slide.bullets?.length) {
    html += `<ul class="panel-bullets">${slide.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
  }
  if (slide.formulas?.length) {
    html += `<div class="panel-formulas">${slide.formulas.map(
      (f) => `<div class="panel-formula">${katex.renderToString(f, { throwOnError: false, displayMode: true })}</div>`
    ).join('')}</div>`
  }
  if (slide.figure?.description) {
    html += `<div class="panel-figure"><span class="panel-figure-label">Figure</span><p>${escapeHtml(slide.figure.description)}</p></div>`
  }
  if (slide.notes) {
    html += `<div class="panel-notes"><span class="panel-notes-label">Instructor notes</span><p>${escapeHtml(slide.notes)}</p></div>`
  }

  // Quiz section
  html += renderQuizSection(week, slideNumber)

  panelBodyEl.innerHTML = html
  highlightCodeBlocks(panelBodyEl)
}

/** Renders the quiz prompt / quiz questions / results section at the bottom of a slide. */
function renderQuizSection(week, slideNumber) {
  const qs = getQuizForSlide(week, slideNumber)
  if (!qs) return '' // No quiz for title/summary slides

  const existingLevel = state.understanding.getLevel(week, slideNumber)
  const qState = state.quizState

  // Already completed this quiz
  if (existingLevel && (!qState || qState.week !== week || qState.slide !== slideNumber)) {
    return renderQuizResult(existingLevel, week, slideNumber, null)
  }

  // Quiz is active for this slide
  if (qState && qState.week === week && qState.slide === slideNumber) {
    if (qState.submitted) {
      return renderQuizResult(qState.result.level, week, slideNumber, qState)
    }
    return renderQuizQuestions(qState)
  }

  // Default: show the quiz prompt
  return `
    <div class="quiz-prompt" id="quiz-prompt">
      <div class="quiz-prompt-text">
        🎯 <strong>Would you like to test your understanding of this topic?</strong>
      </div>
      <div class="quiz-prompt-actions">
        <button class="quiz-btn quiz-btn-primary" id="quiz-start-btn">Test My Understanding</button>
        <button class="quiz-btn quiz-btn-secondary" id="quiz-skip-btn">Skip & Mark as Understood</button>
      </div>
    </div>`
}

function renderQuizQuestions(qState) {
  const { questions, answers } = qState
  let html = `<div class="quiz-container" id="quiz-container">
    <div class="quiz-header">Understanding Check · ${questions.length} questions</div>`

  questions.forEach((q, qi) => {
    html += `<div class="quiz-question">
      <div class="quiz-question-text">${qi + 1}. ${escapeHtml(q.question)}</div>`
    q.options.forEach((opt, oi) => {
      const selected = answers[qi] === oi ? 'selected' : ''
      html += `<label class="quiz-option ${selected}">
        <input type="radio" name="q${qi}" value="${oi}" ${answers[qi] === oi ? 'checked' : ''}>
        ${escapeHtml(opt)}
      </label>`
    })
    html += `</div>`
  })

  const allAnswered = answers.every(a => a !== null)
  html += `<div class="quiz-submit-row">
    <button class="quiz-btn quiz-btn-primary" id="quiz-submit-btn" ${!allAnswered ? 'disabled style="opacity:0.5"' : ''}>Submit Answers</button>
  </div></div>`
  return html
}

function renderQuizResult(level, week, slideNumber, qState) {
  const RESULT_META = {
    green:  { emoji: '🎉', title: 'Excellent! You understood this topic.',    subtitle: '3/3 correct', cls: 'result-green' },
    yellow: { emoji: '👍', title: 'Good effort! You partially understood this.', subtitle: '2/3 correct', cls: 'result-yellow' },
    red:    { emoji: '📚', title: 'Let\'s revisit this topic.',               subtitle: '0–1/3 correct', cls: 'result-red' },
  }
  const rm = RESULT_META[level]
  const subtitle = qState ? `${qState.result.score}/${qState.result.total} correct` : rm.subtitle

  let html = `<div class="quiz-result ${rm.cls}">
    <div class="quiz-result-emoji">${rm.emoji}</div>
    <div class="quiz-result-title">${rm.title}</div>
    <div class="quiz-result-subtitle">${subtitle}</div>
  </div>`

  // Adaptive learning response
  const adaptive = getAdaptiveResponse(week, slideNumber, level)
  if (adaptive) {
    const ICONS = { green: '✅', yellow: '💡', red: '🔍' }
    html += `<div class="adaptive-card">
      <div class="adaptive-card-header">
        <span class="adaptive-card-icon">${ICONS[level]}</span>
        <span class="adaptive-card-title">${escapeHtml(adaptive.title)}</span>
      </div>
      <div class="adaptive-card-body">${adaptive.content}</div>
      ${adaptive.followUp ? `
        <div class="adaptive-followup">
          <div class="adaptive-followup-label">Think About It</div>
          <div class="adaptive-followup-text">${escapeHtml(adaptive.followUp)}</div>
        </div>` : ''}
    </div>`
  }

  // Retake quiz option
  html += `<div style="margin-top:12px; text-align:center;">
    <button class="quiz-btn quiz-btn-secondary" id="quiz-retake-btn">Retake Quiz</button>
  </div>`

  return html
}

function openSlidePanel(week, slideNumber) {
  const lecture = state.lecturesByWeek[week]
  state.panelWeek  = week
  state.panelSlide = slideNumber

  // Reset quiz state when navigating to a new slide
  if (!state.quizState || state.quizState.week !== week || state.quizState.slide !== slideNumber) {
    state.quizState = null
  }

  // Mark as visited
  state.understanding.markVisited(week, slideNumber)
  updateCoverageBar()
  renderSuggestions() // Update suggestions to reflect new context

  panelLectureEl.textContent = lecture ? `Week ${week} — ${lecture.title}` : `Week ${week}`
  panelPositionEl.textContent = getSlide(state.lecturesByWeek, week, slideNumber)
    ? `Slide ${slideNumber} of ${lecture?.slides.length ?? 15}`
    : `Slide ${slideNumber} not found`

  const total = lecture ? lecture.slides.length : 15
  panelPrevBtn.disabled = slideNumber <= 1
  panelNextBtn.disabled = slideNumber >= total

  renderSlidePanelBody(week, slideNumber)

  panelEl.hidden = false
  backdropEl.hidden = false
  requestAnimationFrame(() => {
    panelEl.classList.add('open')
    backdropEl.classList.add('open')
  })
}

function navigatePanel(delta) {
  if (state.panelWeek == null || state.panelSlide == null) return
  const next  = state.panelSlide + delta
  const total = state.lecturesByWeek[state.panelWeek]?.slides.length || 15
  if (next < 1 || next > total) return
  openSlidePanel(state.panelWeek, next)
}

function closeSlidePanel() {
  state.panelWeek  = null
  state.panelSlide = null
  state.quizState  = null
  panelEl.classList.remove('open')
  backdropEl.classList.remove('open')
  renderSuggestions() // Reset suggestions to conversation-based context
  setTimeout(() => {
    panelEl.hidden = true
    backdropEl.hidden = true
  }, 220)
}

// ── Quiz interactions (event delegation inside panel body) ──────────────
function handlePanelBodyClick(e) {
  const week  = state.panelWeek
  const slide = state.panelSlide
  if (week == null || slide == null) return

  // "Test My Understanding" button
  if (e.target.id === 'quiz-start-btn') {
    const qs = getQuizForSlide(week, slide)
    if (!qs) return
    state.quizState = {
      week, slide,
      questions: qs,
      answers: new Array(qs.length).fill(null),
      submitted: false,
      result: null,
    }
    renderSlidePanelBody(week, slide)
    return
  }

  // "Skip & Mark as Understood" button
  if (e.target.id === 'quiz-skip-btn') {
    state.understanding.setLevel(week, slide, 'green')
    state.quizState = null
    updateCoverageBar()
    renderSlidePanelBody(week, slide)
    return
  }

  // Radio option selection
  const optLabel = e.target.closest('.quiz-option')
  if (optLabel && state.quizState && !state.quizState.submitted) {
    const radio = optLabel.querySelector('input[type="radio"]')
    if (radio) {
      const qi = parseInt(radio.name.replace('q', ''), 10)
      const oi = parseInt(radio.value, 10)
      state.quizState.answers[qi] = oi
      renderSlidePanelBody(week, slide)
    }
    return
  }

  // "Submit Answers" button
  if (e.target.id === 'quiz-submit-btn') {
    if (!state.quizState) return
    const result = scoreQuiz(state.quizState.answers, state.quizState.questions)
    state.quizState.submitted = true
    state.quizState.result = result
    state.understanding.setLevel(week, slide, result.level)
    updateCoverageBar()
    renderSlidePanelBody(week, slide)
    return
  }

  // "Retake Quiz" button
  if (e.target.id === 'quiz-retake-btn') {
    const qs = getQuizForSlide(week, slide)
    if (!qs) return
    state.quizState = {
      week, slide,
      questions: qs,
      answers: new Array(qs.length).fill(null),
      submitted: false,
      result: null,
    }
    renderSlidePanelBody(week, slide)
    return
  }
}

// ── Profiles ────────────────────────────────────────────────────────────
function renderConversationFromScratch() {
  chatEl.innerHTML = ''
  messageEls.clear()

  if (state.messages.length === 0) {
    chatEl.innerHTML = `
      <div class="empty-state">
        <span class="empty-badge">${escapeHtml(state.course.code)}</span>
        <div class="empty-ai-badge">✦ AI Tutor</div>
        <h2>Hi ${escapeHtml(state.student.name.split(' ')[0])}</h2>
        <p class="empty-course">${escapeHtml(state.course.title)}</p>
        <p class="empty-hint">Your AI study assistant — ask anything and every answer will trace back to the exact lecture slide it came from.</p>
      </div>`
    return
  }

  for (const msg of state.messages) {
    appendMessageNode(msg)
  }
  scrollChatToBottom()
}

function loadProfile(key) {
  if (state.isStreaming) state.currentController?.abort()
  state.activeProfileKey = key
  const data = state.profiles[key]
  state.course   = data.course
  state.student  = data.student
  state.messages = (data.messages || []).map((m) => ({
    id: m.id,
    role: m.role,
    text: m.content,
    citations: m.citations || [],
    status: 'done',
  }))
  idCounter = 0
  state.selectedWeek = null
  state.detailOpen = false
  state.confidence.clear()
  state.understanding.clear()
  state.quizState = null
  state.panelWeek = null
  state.panelSlide = null

  renderConversationFromScratch()
  updateCoverageBar()
  renderSuggestions()
  updateBrandHeader()
}

function updateBrandHeader() {
  brandCodeEl.textContent = state.course.code
  brandTitleEl.textContent = state.course.title
  const initial = state.student.name.trim()[0]?.toUpperCase() || '?'
  studentBadgeEl.hidden = false
  studentBadgeEl.innerHTML = `<span class="student-avatar">${initial}</span><span class="student-name">${escapeHtml(state.student.name)}</span>`
}

// ── Theme ───────────────────────────────────────────────────────────────
function applyTheme(theme) {
  state.theme = theme
  document.documentElement.setAttribute('data-theme', theme)
  themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme')
  themeIconSun.hidden  = theme === 'dark'
  themeIconMoon.hidden = theme !== 'dark'
  hljsLight.disabled   = theme === 'dark'
  hljsDark.disabled    = theme !== 'dark'
}


// ── Screen navigation ──────────────────────────────────────────────────
function switchScreen(name) {
  state.currentScreen = name
  appEl.dataset.screen = name
  navTutorBtn.classList.toggle('active', name === 'tutor')
  navRevisionBtn.classList.toggle('active', name === 'revision')
  navTutorBtn.setAttribute('aria-pressed', name === 'tutor')
  navRevisionBtn.setAttribute('aria-pressed', name === 'revision')
}

// ── New Chat ───────────────────────────────────────────────────────────
function startNewChat() {
  // Save current session to history if it has user messages
  const userMessages = state.messages.filter(m => m.role === 'user')
  if (userMessages.length > 0) {
    const first = userMessages[0]
    state.chatSessions.push({
      id: `sess-${Date.now()}`,
      profileKey: state.activeProfileKey,
      studentName: state.student.name,
      messages: state.messages.map(m => ({ ...m })),
      previewText: first.text.slice(0, 72) + (first.text.length > 72 ? '…' : ''),
      messageCount: state.messages.filter(m => m.role !== 'note').length,
    })
  }
  if (state.isStreaming) state.currentController?.abort()
  state.messages = []
  state.quizState = null
  state.detailOpen = false
  state.panelWeek = null
  state.panelSlide = null
  renderConversationFromScratch()
  renderSuggestions()
  inputEl.focus()
}

// ── Past chats drawer ──────────────────────────────────────────────────
function openPastChats() {
  renderPastChatsList()
  pastChatsDrawerEl.hidden = false
  pastChatsBackdrop.hidden = false
  requestAnimationFrame(() => {
    pastChatsDrawerEl.classList.add('open')
    pastChatsBackdrop.classList.add('open')
  })
}

function closePastChats() {
  pastChatsDrawerEl.classList.remove('open')
  pastChatsBackdrop.classList.remove('open')
  setTimeout(() => {
    pastChatsDrawerEl.hidden = true
    pastChatsBackdrop.hidden = true
  }, 240)
}

function renderPastChatsList() {
  const items = []

  // Most-recent saved sessions first
  for (const sess of [...state.chatSessions].reverse()) {
    items.push({
      id: sess.id,
      type: 'session',
      profileKey: '',
      name: sess.studentName,
      preview: sess.previewText,
      count: sess.messageCount,
      isActive: false,
    })
  }

  // Preloaded profiles (sample conversations)
  for (const [key, data] of Object.entries(state.profiles)) {
    const msgs = data.messages || []
    const firstUser = msgs.find(m => m.role === 'user')
    const preview = firstUser
      ? (firstUser.content || firstUser.text || '').slice(0, 72) + '…'
      : 'No messages yet'
    items.push({
      id: `profile-${key}`,
      type: 'profile',
      profileKey: key,
      name: data.student.name,
      preview,
      count: msgs.length,
      isActive: state.activeProfileKey === key && state.chatSessions.length === 0,
    })
  }

  if (items.length === 0) {
    pastChatsListEl.innerHTML = `<p class="past-chats-empty">No past chats yet.<br>Start a conversation and use “New Chat” to save it here.</p>`
    return
  }

  pastChatsListEl.innerHTML = items.map(item => `
    <button class="past-chat-item${item.isActive ? ' past-chat-active' : ''}"
      data-chat-id="${item.id}" data-chat-type="${item.type}" data-profile-key="${item.profileKey}">
      <div class="past-chat-meta-row">
        <span class="past-chat-name">${escapeHtml(item.name)}</span>
        <span class="past-chat-count">${item.count} msg${item.count !== 1 ? 's' : ''}</span>
      </div>
      <div class="past-chat-preview">${escapeHtml(item.preview)}</div>
    </button>
  `).join('')
}

function loadSession(chatId, chatType, profileKey) {
  if (chatType === 'profile') {
    loadProfile(profileKey)
  } else {
    const sess = state.chatSessions.find(s => s.id === chatId)
    if (!sess) return
    if (state.isStreaming) state.currentController?.abort()
    state.messages = sess.messages.map(m => ({ ...m }))
    state.quizState = null
    state.panelWeek = null
    state.panelSlide = null
    renderConversationFromScratch()
    renderSuggestions()
    updateCoverageBar()
  }
  closePastChats()
  switchScreen('tutor')
}

// ── Static event wiring ──────────────────────────────────────────────────
function wireEvents() {
  // Single composer button: Send when idle, Stop when streaming
  composerBtn.addEventListener('click', () => {
    if (state.isStreaming) {
      state.userAborted = true
      state.currentController?.abort()
      // Flip back to Send immediately — setStreaming(false) in finally will confirm
      setStreaming(false)
    } else {
      handleSubmit()
    }
  })
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSubmit()
  })

  // Screen navigation
  navTutorBtn.addEventListener('click', () => switchScreen('tutor'))
  navRevisionBtn.addEventListener('click', () => switchScreen('revision'))

  // New chat
  newChatBtn.addEventListener('click', startNewChat)

  // Past chats drawer
  pastChatsTrigger.addEventListener('click', openPastChats)
  pastChatsCloseEl.addEventListener('click', closePastChats)
  pastChatsBackdrop.addEventListener('click', closePastChats)
  pastChatsListEl.addEventListener('click', (e) => {
    const item = e.target.closest('.past-chat-item')
    if (!item) return
    loadSession(item.dataset.chatId, item.dataset.chatType, item.dataset.profileKey)
  })

  suggestionsEl.addEventListener('click', (e) => {
    if (state.isStreaming) return
    const chip = e.target.closest('.suggestion-chip')
    if (!chip) return
    // Support both scenario-based and free-text chips
    if (chip.dataset.scenario) {
      const id = chip.dataset.scenario
      const scenario = getScenario(id)
      sendScenario(id, scenario.prompt)
    } else if (chip.dataset.prompt) {
      inputEl.value = chip.dataset.prompt
      handleSubmit()
    }
  })

  // Delegated: citation chips and retry buttons live inside message nodes
  // that get replaced constantly during streaming, so one listener on the
  // container (rather than one per chip) avoids re-binding on every chunk.
  chatEl.addEventListener('click', (e) => {
    const chip = e.target.closest('.citation-chip')
    if (chip) {
      openSlidePanel(Number(chip.dataset.week), Number(chip.dataset.slide))
      return
    }
    const retry = e.target.closest('.retry-btn')
    if (retry) {
      retryMessage(retry.dataset.retry)
      return
    }
  })

  segmentsEl.addEventListener('click', (e) => {
    const seg = e.target.closest('.coverage-segment')
    if (!seg) return
    const week = Number(seg.dataset.week)
    if (state.selectedWeek === week) {
      // Same topic: toggle detail open/closed; keep topic highlighted
      state.detailOpen = !state.detailOpen
    } else {
      // Different topic: switch selection and open detail
      state.selectedWeek = week
      state.detailOpen = true
      renderSuggestions()
    }
    updateCoverageBar()
  })

  detailEl.addEventListener('click', (e) => {
    const dot = e.target.closest('.detail-dot')
    if (!dot) return
    openSlidePanel(Number(dot.dataset.week), Number(dot.dataset.slide))
  })

  panelPrevBtn.addEventListener('click', () => navigatePanel(-1))
  panelNextBtn.addEventListener('click', () => navigatePanel(1))

  // Quiz interactions delegated on the slide panel body
  panelBodyEl.addEventListener('click', handlePanelBodyClick)

  panelCloseBtn.addEventListener('click', closeSlidePanel)
  backdropEl.addEventListener('click', closeSlidePanel)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panelEl.hidden) closeSlidePanel()
  })


  themeToggleBtn.addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light')
  })
}

// ── Boot ────────────────────────────────────────────────────────────────
async function init() {
  const [lecturesByWeek, ana, ben] = await Promise.all([
    loadLectures(),
    fetch('data/conversation.json').then((r) => r.json()),
    fetch('data/conversation-empty.json').then((r) => r.json()),
  ])

  state.lecturesByWeek = lecturesByWeek
  state.profiles = { ana, ben }

  wireEvents()
  applyTheme('light')
  switchScreen('tutor')  // initialise nav tab active state
  loadProfile('ana')
}

init().catch((err) => {
  chatEl.innerHTML = `<div class="boot-error">Couldn't load the course data: ${escapeHtml(err.message)}. Check that you're running this through a local server, not opening index.html directly.</div>`
  console.error(err)
})
