// Module-scope handler (survives re-renders; innerHTML <script> never executes)
window.toggleBriefDecision = function (id, checked) {
  const state = window.__vaState || { userAnswers: {} };
  const current = (state.userAnswers && state.userAnswers.decisions) || [];
  const updated = checked ? [...current, id] : current.filter(x => x !== id);
  window.vaBriefAction('decisions', updated);
};

export function renderDailyBriefBuilder(scenario, timeRemaining, answers) {
  const { inputs, idealBrief } = scenario.payload;
  const pct = (timeRemaining / scenario.timeLimit) * 100;

  return `
    <div class="card">
      <div class="card-title">${scenario.icon} ${scenario.title}</div>
      <p style="color:var(--muted); margin-bottom:16px;">${scenario.description}</p>
      <div class="timer-bar"><div class="timer-fill" style="width:${pct}%"></div></div>
      
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:16px;">
        <div class="card" style="max-height:70vh; overflow:auto;">
          <div class="card-title">Inputs</div>
          
          <div class="form-group">
            <label class="form-label">Top 3 Priorities (one per line)</label>
            <textarea class="form-textarea" id="top3" rows="4" oninput="window.vaBriefAction('top3', this.value.split('\n'))">${(answers.top3 || inputs.priorities).join('\n')}</textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Decisions Needed Today</label>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${inputs.decisions.filter(d => d.status === 'pending').map(d => `
                <label style="display:flex; align-items:flex-start; gap:8px; padding:10px; background:var(--card); border:1px solid var(--border); border-radius:8px; cursor:pointer;">
                  <input type="checkbox" ${answers.decisions?.includes(d.id) ? 'checked' : ''} onchange="window.toggleBriefDecision('${d.id}', this.checked)" style="accent-color:var(--accent); margin-top:2px;">
                  <div>
                    <div style="font-weight:500;">${d.title}</div>
                    <div style="font-size:0.8rem; color:var(--muted);">Owner: ${d.owner} • Deadline: ${d.deadline}</div>
                  </div>
                </label>
              `).join('')}
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Travel Note</label>
            <textarea class="form-textarea" id="travelNote" rows="2" oninput="window.vaBriefAction('travelNote', this.value)">${answers.travelNote || ''}</textarea>
          </div>
          
          <div class="form-group">
            <label class="form-label">Prep Notes</label>
            <textarea class="form-textarea" id="prepNotes" rows="3" oninput="window.vaBriefAction('prepNotes', this.value)">${answers.prepNotes || ''}</textarea>
          </div>
        </div>
        
        <div class="card" style="max-height:70vh; overflow:auto;">
          <div class="card-title">Preview</div>
          <div style="font-size:0.9rem; line-height:1.7; white-space:pre-wrap; font-family:inherit;">${generatePreview(answers, inputs, idealBrief)}</div>
        </div>
      </div>
      
      <button class="btn btn-primary" style="margin-top:16px; width:100%;" onclick="window.vaScoreAction('finish')">Submit Brief</button>
    </div>

  `;
}

function generatePreview(answers, inputs, ideal) {
  let out = '';
  out += '📋 DAILY BRIEF — ' + new Date().toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric'}) + '\n\n';
  out += '🎯 TOP 3 PRIORITIES\n';
  (answers.top3 || inputs.priorities).forEach((p,i) => out += `${i+1}. ${p}\n`);
  out += '\n⚡ DECISIONS NEEDED TODAY\n';
  (answers.decisions || []).forEach(id => {
    const d = inputs.decisions.find(x => x.id === id);
    if (d) out += `• ${d.title} — Owner: ${d.owner} | Deadline: ${d.deadline}\n`;
  });
  if (answers.travelNote) out += '\n✈️ TRAVEL\n' + answers.travelNote + '\n';
  if (answers.prepNotes) out += '\n📝 PREP NOTES\n' + answers.prepNotes + '\n';
  return out;
}