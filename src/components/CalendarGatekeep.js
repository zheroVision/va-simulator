export function renderCalendarGatekeep(scenario, timeRemaining, answers) {
  const conflicts = scenario.payload.conflicts;
  const pct = (timeRemaining / scenario.timeLimit) * 100;

  return `
    <div class="card">
      <div class="card-title">${scenario.icon} ${scenario.title}</div>
      <p style="color:var(--muted); margin-bottom:16px;">${scenario.description}</p>
      <div class="timer-bar"><div class="timer-fill" style="width:${pct}%"></div></div>
      <div style="display:flex; flex-direction:column; gap:12px;">
        ${conflicts.map(c => `
          <div class="card" style="padding:16px; border-left:4px solid ${c.conflict ? 'var(--danger)' : 'var(--success)'};">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap;">
              <div style="flex:1; min-width:200px;">
                <div style="font-weight:600; font-size:1.05rem;">${c.title}</div>
                <div style="color:var(--muted); font-size:0.9rem; margin-top:4px;">${c.time} • ${c.attendees.join(', ')}</div>
                <div style="color:var(--accent); font-size:0.85rem; margin-top:4px;">Prep: ${c.prep}</div>
                ${c.conflict ? `<div style="color:var(--danger); font-size:0.85rem; margin-top:4px;">⚠️ Conflicts with ${conflicts.find(x => x.id === c.conflictsWith)?.title}</div>` : ''}
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-primary" ${answers[c.id] === 'keep' ? 'style="background:var(--success)"' : ''} onclick="window.vaCalendarAction(${c.id}, 'keep')">Keep</button>
                <button class="btn btn-ghost" ${answers[c.id] === 'reschedule' ? 'style="border-color:var(--warn);color:var(--warn)"' : ''} onclick="window.vaCalendarAction(${c.id}, 'reschedule')">Reschedule</button>
                <button class="btn btn-danger" ${answers[c.id] === 'cancel' ? 'style="background:var(--danger)"' : ''} onclick="window.vaCalendarAction(${c.id}, 'cancel')">Cancel</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary" style="margin-top:16px; width:100%;" onclick="window.vaScoreAction('finish')">Finish & Score</button>
    </div>
  `;
}