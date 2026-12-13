export function renderTravelFireDrill(scenario, timeRemaining, answers) {
  const { situation, issues, options } = scenario.payload;
  const pct = (timeRemaining / scenario.timeLimit) * 100;

  function formatOpt(opt) {
    if (opt.route) return opt.route + ' \u2022 ' + opt.dep + '\u2192' + opt.arr;
    if (opt.time) return opt.time + ' \u2022 $' + opt.cost;
    const costStr = opt.cost ? '$' + opt.cost : '';
    const successStr = opt.success ? ' \u2022 ' + Math.round(opt.success * 100) + '% success' : '';
    return costStr + successStr;
  }

  return `
    <div class="card">
      <div class="card-title">${scenario.icon} ${scenario.title}</div>
      <p style="color:var(--muted); margin-bottom:12px;">${scenario.description}</p>
      <div style="background:var(--drop-bg); padding:16px; border-radius:8px; margin-bottom:16px; font-size:0.9rem; line-height:1.6;">
        <strong>${situation}</strong>
      </div>
      <div class="timer-bar"><div class="timer-fill" style="width:${pct}%"></div></div>
      <div style="display:flex; flex-direction:column; gap:16px; margin-top:16px;">
        ${issues.map(issue => {
          const opts = options[issue.type + 's'] || options[issue.type] || [];
          return `
            <div class="card" style="border-left:4px solid ${issue.severity === 'critical' ? 'var(--danger)' : issue.severity === 'high' ? 'var(--warn)' : 'var(--accent)'};">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap;">
                <div style="flex:1; min-width:200px;">
                  <div style="font-weight:600;">${issue.title}</div>
                  <div style="color:var(--muted); font-size:0.9rem; margin-top:4px;">${issue.detail}</div>
                  <span class="badge" style="background:${issue.severity === 'critical' ? 'rgba(239,68,68,0.2)' : issue.severity === 'high' ? 'rgba(245,158,11,0.2)' : 'rgba(34,211,238,0.2)'}; color:${issue.severity === 'critical' ? 'var(--danger)' : issue.severity === 'high' ? 'var(--warn)' : 'var(--accent)'}; border:none; margin-top:8px;">${issue.severity.toUpperCase()}</span>
                </div>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  ${opts.map(opt => `
                    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; padding:8px 12px; background:var(--card); border:1px solid ${answers[issue.id] === opt.id ? 'var(--accent)' : 'var(--border)'}; border-radius:8px; transition:all 0.15s;" onmouseover="this.style.borderColor='var(--accent)'" onmouseout="this.style.borderColor='${answers[issue.id] === opt.id ? 'var(--accent)' : 'var(--border)'}'">
                      <input type="radio" name="${issue.id}" value="${opt.id}" ${answers[issue.id] === opt.id ? 'checked' : ''} onchange="window.vaTravelAction('${issue.id}', '${opt.id}')" style="accent-color:var(--accent);">
                      <div>
                        <div style="font-weight:500;">${opt.carrier || opt.name || opt.type}</div>
                        <div style="font-size:0.8rem; color:var(--muted);">${formatOpt(opt)}</div>
                      </div>
                    </label>
                  `).join('')}
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="display:flex; gap:12px; margin-top:16px;">
        <label style="flex:1; display:flex; align-items:center; gap:8px; padding:12px; background:var(--card); border:1px solid var(--border); border-radius:8px; cursor:pointer;">
          <input type="checkbox" ${answers.notifyBoard ? 'checked' : ''} onchange="window.vaTravelAction('notifyBoard', this.checked)" style="accent-color:var(--accent);"> Notify board of delay
        </label>
        <label style="flex:1; display:flex; align-items:center; gap:8px; padding:12px; background:var(--card); border:1px solid var(--border); border-radius:8px; cursor:pointer;">
          <input type="checkbox" ${answers.bufferTime ? 'checked' : ''} onchange="window.vaTravelAction('bufferTime', this.checked)" style="accent-color:var(--accent);"> Add 90min buffer
        </label>
      </div>
      <button class="btn btn-primary" style="margin-top:16px; width:100%;" onclick="window.vaScoreAction('finish')">Finish & Score</button>
    </div>
  `;
}