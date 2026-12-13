export function renderDecisionDeck(scenario, timeRemaining, answers) {
  const { context, options, execPrefs } = scenario.payload;
  const pct = (timeRemaining / scenario.timeLimit) * 100;

  return `
    <div class="card">
      <div class="card-title">${scenario.icon} ${scenario.title}</div>
      <p style="color:var(--muted); margin-bottom:16px;">${scenario.description}</p>
      <div style="background:var(--drop-bg); padding:16px; border-radius:8px; margin-bottom:16px; font-size:0.9rem;">${context}</div>
      <div style="background:rgba(168,85,247,0.1); border:1px solid rgba(168,85,247,0.3); padding:12px; border-radius:8px; margin-bottom:20px; font-size:0.85rem;">
        <strong>Exec Preference:</strong> ${execPrefs}
      </div>
      <div class="timer-bar"><div class="timer-fill" style="width:${pct}%"></div></div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px,1fr)); gap:16px; margin-top:16px;">
        ${options.map(opt => `
          <div class="card" style="border-left:4px solid ${answers.recommendation === opt.id ? 'var(--accent)' : 'var(--border)'};">
            <div style="font-weight:600; margin-bottom:8px;">${opt.title}</div>
            <div style="color:var(--muted); font-size:0.9rem; margin-bottom:12px;">${opt.summary}</div>
            <div style="margin-bottom:12px;">
              <strong style="color:var(--success);">Pros:</strong>
              <ul style="margin:8px 0 0 18px; font-size:0.85rem; color:var(--text);">${opt.pros.map(p => `<li>${p}</li>`).join('')}</ul>
            </div>
            <div style="margin-bottom:12px;">
              <strong style="color:var(--danger);">Cons:</strong>
              <ul style="margin:8px 0 0 18px; font-size:0.85rem; color:var(--text);">${opt.cons.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
            <div style="display:flex; gap:12px; font-size:0.8rem; color:var(--muted); margin-bottom:12px;">
              <span>Projected ARR: $${opt.metrics.projectedARR}M</span>
              <span>Payback: ${opt.metrics.paybackMonths}mo</span>
              <span>Risk: ${opt.metrics.risk}</span>
            </div>
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
              <input type="radio" name="recommendation" value="${opt.id}" ${answers.recommendation === opt.id ? 'checked' : ''} onchange="window.vaDecisionAction('recommendation', '${opt.id}')" style="accent-color:var(--accent);">
              <span style="font-weight:600;">Recommend This</span>
            </label>
          </div>
        `).join('')}
      </div>
      <div class="form-group" style="margin-top:20px;">
        <label class="form-label">Rationale (exec will read this)</label>
        <textarea class="form-textarea" placeholder="Explain your recommendation and any conditions..." oninput="window.vaDecisionAction('rationale', this.value)">${answers.rationale || ''}</textarea>
      </div>
      <button class="btn btn-primary" style="margin-top:16px; width:100%;" onclick="window.vaScoreAction('finish')">Submit Decision</button>
    </div>
  `;
}