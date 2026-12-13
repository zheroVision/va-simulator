import './style.css';
import { personas } from './data/personas.js';
import { scenarios } from './data/scenarios.js';
import { renderClientRoster } from './components/ClientRoster.js';
import { renderScenarioSelect } from './components/ScenarioSelect.js';
import { renderInboxTriage } from './components/InboxTriage.js';
import { renderCalendarGatekeep } from './components/CalendarGatekeep.js';
import { renderTravelFireDrill } from './components/TravelFireDrill.js';
import { renderDecisionDeck } from './components/DecisionDeck.js';
import { renderDailyBriefBuilder } from './components/DailyBriefBuilder.js';
import { renderScoreboard } from './components/Scoreboard.js';

const state = {
  currentScreen: 'roster',
  selectedPersona: null,
  selectedScenario: null,
  scenarioData: null,
  userAnswers: {},
  timer: null,
  timeRemaining: 0,
  xp: parseInt(localStorage.getItem('va_xp') || '0'),
  streak: parseInt(localStorage.getItem('va_streak') || '0'),
  completedScenarios: JSON.parse(localStorage.getItem('va_completed') || '[]'),
  unlockedPersonas: JSON.parse(localStorage.getItem('va_unlocked') || '["exec_01", "founder_01"]'),
};

function saveState() {
  localStorage.setItem('va_xp', state.xp.toString());
  localStorage.setItem('va_streak', state.streak.toString());
  localStorage.setItem('va_completed', JSON.stringify(state.completedScenarios));
  localStorage.setItem('va_unlocked', JSON.stringify(state.unlockedPersonas));
}

const app = document.getElementById('app');

function render() {
  const header = `
    <header class="header">
      <h1>VA Simulator</h1>
      <div style="display:flex; gap:8px; align-items:center;">
        <span style="font-size:0.85rem; color:var(--muted);">⚡ ${state.xp} XP</span>
        <span style="font-size:0.85rem; color:var(--accent);">🔥 ${state.streak}</span>
      </div>
    </header>
  `;

  let content = '';
  switch (state.currentScreen) {
    case 'roster':
      content = renderClientRoster(personas, state.unlockedPersonas);
      break;
    case 'select':
      content = renderScenarioSelect(state.selectedPersona, scenarios);
      break;
    case 'inbox':
      content = renderInboxTriage(state.scenarioData, state.timeRemaining, state.userAnswers);
      break;
    case 'calendar':
      content = renderCalendarGatekeep(state.scenarioData, state.timeRemaining, state.userAnswers);
      break;
    case 'travel':
      content = renderTravelFireDrill(state.scenarioData, state.timeRemaining, state.userAnswers);
      break;
    case 'decision':
      content = renderDecisionDeck(state.scenarioData, state.timeRemaining, state.userAnswers);
      break;
    case 'brief':
      content = renderDailyBriefBuilder(state.scenarioData, state.timeRemaining, state.userAnswers);
      break;
    case 'scoreboard':
      content = renderScoreboard(state.scenarioData, state.userAnswers);
      break;
  }

  app.innerHTML = header + `<main class="screen">${content}</main>`;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll('.client-card:not(.locked)').forEach(card => {
    card.onclick = () => onSelectPersona(card.dataset.id);
  });
  document.querySelectorAll('.scenario-card').forEach(card => {
    card.onclick = () => onSelectScenario(card.dataset.id);
  });
  const backBtn = document.querySelector('button[onclick*="vaBackRoster"]');
  if (backBtn) backBtn.onclick = () => { state.currentScreen = 'roster'; render(); };
}

function onSelectPersona(personaId) {
  const persona = personas.find(p => p.id === personaId);
  if (!persona) return;
  state.selectedPersona = persona;
  state.currentScreen = 'select';
  render();
}

function onSelectScenario(scenarioId) {
  const scenario = scenarios.find(s => s.id === scenarioId);
  if (!scenario) return;
  state.selectedScenario = scenario;
  state.scenarioData = scenario;
  state.userAnswers = {};
  state.timeRemaining = scenario.timeLimit;
  state.currentScreen = scenario.type;
  startTimer();
  render();
}

function startTimer() {
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeRemaining--;
    if (state.timeRemaining <= 0) {
      clearInterval(state.timer);
      finishScenario();
    }
    render();
  }, 1000);
}

function finishScenario() {
  clearInterval(state.timer);
  state.currentScreen = 'scoreboard';
  render();
}

window.vaInboxAction = (emailId, zone) => {
  state.userAnswers[emailId] = zone;
  render();
};

window.vaCalendarAction = (id, action) => {
  state.userAnswers[id] = action;
  render();
};

window.vaTravelAction = (id, choice) => {
  state.userAnswers[id] = choice;
  render();
};

window.vaDecisionAction = (field, value) => {
  state.userAnswers[field] = value;
  render();
};

window.vaBriefAction = (field, value) => {
  state.userAnswers[field] = value;
  render();
};

window.vaScoreAction = (action) => {
  if (action === 'finish') {
    state.currentScreen = 'scoreboard';
  } else if (action === 'retry') {
    state.userAnswers = {};
    state.timeRemaining = state.selectedScenario.timeLimit;
    state.currentScreen = state.selectedScenario.type;
    startTimer();
  } else if (action === 'next') {
    if (!state.completedScenarios.includes(state.selectedScenario.id)) {
      state.completedScenarios.push(state.selectedScenario.id);
      state.xp += state.selectedScenario.xpReward;
      state.streak++;
      if (state.completedScenarios.length >= 3 && state.unlockedPersonas.length < personas.length) {
        const next = personas.find(p => !state.unlockedPersonas.includes(p.id));
        if (next) state.unlockedPersonas.push(next.id);
      }
    }
    saveState();
    state.currentScreen = 'select';
  } else if (action === 'roster') {
    state.currentScreen = 'roster';
  }
  render();
};

window.__vaState = state;

window.vaBackRoster = () => {
  state.currentScreen = 'roster';
  render();
};

render();