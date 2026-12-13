export function renderScoreboard(scenario, answers = {}) {
  const ideal = (scenario.type === 'brief' && scenario.payload?.idealBrief) ? scenario.payload.idealBrief : (scenario.idealAnswer || {});
  let score = 0, maxScore = 0, breakdown = [];

  if (scenario.type === 'inbox') {
    const zones = ['action', 'waiting', 'reference', 'junk'];
    zones.forEach(z => {
      const idealSet = new Set(ideal[z] || []);
      const userSet = new Set(Object.entries(answers).filter(([_, v]) => v === z).map(([k]) => k));
      const correct = [...idealSet].filter(x => userSet.has(x)).length;
      const incorrect = [...userSet].filter(x => !idealSet.has(x)).length;
      const missed = idealSet.size - correct;
      score += correct * 10;
      maxScore += idealSet.size * 10;
      breakdown.push({ label: z.charAt(0).toUpperCase() + z.slice(1), correct, incorrect, missed, ideal: idealSet.size });
    });
    ideal.mustCatch?.forEach(mc => {
      if (answers[mc] === 'action') score += 25;
      maxScore += 25;
    });
    breakdown.push({ label: 'Must-Catch Bonus', correct: ideal.mustCatch?.filter(mc => answers[mc] === 'action').length || 0, incorrect: 0, missed: 0, ideal: ideal.mustCatch?.length || 0 });
  }
  else if (scenario.type === 'calendar') {
    scenario.payload.conflicts.forEach(c => {
      maxScore += 20;
      const idealAction = ideal.keep.includes(c.id) ? 'keep' : ideal.reschedule.includes(c.id) ? 'reschedule' : 'cancel';
      if (answers[c.id] === idealAction) score += 20;
      breakdown.push({ label: c.title, correct: answers[c.id] === idealAction ? 1 : 0, incorrect: 0, missed: 0, ideal: 1 });
    });
  }
  else if (scenario.type === 'travel') {
    // Answers are keyed by issue ID: 1=flight, 2=visa, 3=hotel (see TravelFireDrill)
    const mapping = [
      { key: 'flight', id: '1' },
      { key: 'visa', id: '2' },
      { key: 'hotel', id: '3' },
      { key: 'notifyBoard', id: 'notifyBoard' },
      { key: 'bufferTime', id: 'bufferTime' },
    ];
    mapping.forEach(({ key, id }) => {
      maxScore += 20;
      const correct = answers[id] === ideal[key];
      if (correct) score += 20;
      breakdown.push({ label: key.charAt(0).toUpperCase() + key.slice(1), correct: correct ? 1 : 0, incorrect: 0, missed: 0, ideal: 1 });
    });
  }
  else if (scenario.type === 'decision') {
    maxScore = 100;
    if (answers.recommendation === ideal.recommendation) score += 50;
    breakdown.push({ label: 'Recommendation', correct: answers.recommendation === ideal.recommendation ? 1 : 0, incorrect: 0, missed: 0, ideal: 1 });
    if (answers.rationale && answers.rationale.length > 50) { score += 30; breakdown.push({ label: 'Rationale Quality', correct: 1, incorrect: 0, missed: 0, ideal: 1 }); }
    else { breakdown.push({ label: 'Rationale Quality', correct: 0, incorrect: 0, missed: 1, ideal: 1 }); }
    score += 20; breakdown.push({ label: 'Conditions', correct: 1, incorrect: 0, missed: 0, ideal: 1 });
  }
  else if (scenario.type === 'brief') {
    maxScore = 100;
    const a = answers || {};
    const top3Arr = Array.isArray(a.top3) ? a.top3.join(' ') : (a.top3 || '');
    const top3Match = top3Arr.toLowerCase().includes(ideal.top3[0].toLowerCase().split(':')[0]);
    if (top3Match) score += 30;
    breakdown.push({ label: 'Top 3 Coverage', correct: top3Match ? 1 : 0, incorrect: 0, missed: 0, ideal: 1 });
    if ((a.decisions || []).includes('d1')) { score += 20; breakdown.push({ label: 'Budget Decision', correct: 1, incorrect: 0, missed: 0, ideal: 1 }); }
    else { breakdown.push({ label: 'Budget Decision', correct: 0, incorrect: 0, missed: 1, ideal: 1 }); }
    if ((a.decisions || []).includes('d2')) { score += 20; breakdown.push({ label: 'CFO Decision', correct: 1, incorrect: 0, missed: 0, ideal: 1 }); }
    else { breakdown.push({ label: 'CFO Decision', correct: 0, incorrect: 0, missed: 1, ideal: 1 }); }
    if (a.travelNote && a.travelNote.includes('UA931')) { score += 15; breakdown.push({ label: 'Travel Accuracy', correct: 1, incorrect: 0, missed: 0, ideal: 1 }); }
    else { breakdown.push({ label: 'Travel Accuracy', correct: 0, incorrect: 0, missed: 1, ideal: 1 }); }
    if (a.prepNotes && a.prepNotes.length > 30) { score += 15; breakdown.push({ label: 'Prep Completeness', correct: 1, incorrect: 0, missed: 0, ideal: 1 }); }
    else { breakdown.push({ label: 'Prep Completeness', correct: 0, incorrect: 0, missed: 1, ideal: 1 }); }
  }

  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  const grade = pct >= 90 ? 'S' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : 'D';

  return `
    <div class="card">
      <div class="card-title">Scenario Complete</div>
      <div class="score-grid">
        <div class="score-card">
          <div class="score-value">${pct}%</div>
          <div class="score-label">Accuracy</div>
        </div>
        <div class="score-card">
          <div class="score-value">${grade}</div>
          <div class="score-label">Grade</div>
        </div>
        <div class="score-card">
          <div class="score-value">+${scenario.xpReward}</div>
          <div class="score-label">XP Earned</div>
        </div>
        <div class="score-card">
          <div class="score-value">${Math.floor(scenario.timeLimit/60)}m</div>
          <div class="score-label">Time Limit</div>
        </div>
      </div>
      
      <div class="breakdown">
        ${breakdown.map(b => `
          <div class="breakdown-row">
            <div class="breakdown-label">
              <span>${b.label}</span>
              ${b.correct ? '<span class="correct">✓ ' + b.correct + '</span>' : ''}
              ${b.missed ? '<span class="missed">○ ' + b.missed + '</span>' : ''}
            </div>
            <div class="breakdown-value">${b.ideal > 0 ? Math.round((b.correct/b.ideal)*100) + '%' : '-'}</div>
          </div>
        `).join('')}
      </div>
      
      <div style="display:flex; gap:12px; margin-top:24px;">
        <button class="btn btn-primary" style="flex:1;" onclick="window.vaScoreAction('retry')">Retry Scenario</button>
        <button class="btn btn-ghost" style="flex:1;" onclick="window.vaScoreAction('next')">Next Scenario</button>
      </div>
      <button class="btn btn-ghost" style="margin-top:12px; width:100%;" onclick="window.vaScoreAction('roster')">Back to Clients</button>
    </div>
  `;
}