export function renderScenarioSelect(persona, scenarios) {
  return `
    <div class="card">
      <div class="card-title">
        <span style="font-size:1.5rem;">${persona.avatar}</span> ${persona.name} — Scenarios
      </div>
      <div class="scenario-grid">
        ${scenarios.map(s => `
          <div class="scenario-card" data-id="${s.id}">
            <div class="scenario-icon">${s.icon}</div>
            <div class="scenario-title">${s.title}</div>
            <div class="scenario-desc">${s.description}</div>
            <div class="scenario-meta">
              <span>⏱ ${Math.floor(s.timeLimit/60)} min</span>
              <span>⚡ ${s.xpReward} XP</span>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-ghost" style="margin-top:16px; width:100%;" onclick="window.vaBackRoster()">← Back to Clients</button>
    </div>
  `;
}