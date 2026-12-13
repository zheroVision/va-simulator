export function renderInboxTriage(scenario, timeRemaining, answers) {
  const emails = scenario.payload.emails;
  const zones = ['action', 'waiting', 'reference', 'junk'];
  const zoneLabels = { action: 'Action', waiting: 'Waiting', reference: 'Reference', junk: 'Junk/Newsletters' };
  const zoneIcons = { action: '⚡', waiting: '⏳', reference: '📚', junk: '🗑️' };
  const pct = (timeRemaining / scenario.timeLimit) * 100;

  return `
    <div class="card">
      <div class="card-title">${scenario.icon} ${scenario.title}</div>
      <p style="color:var(--muted); margin-bottom:16px;">${scenario.description}</p>
      <div class="timer-bar"><div class="timer-fill" style="width:${pct}%"></div></div>
      <div class="drop-zones">
        ${zones.map(z => `
          <div class="drop-zone" id="zone-${z}" ondragover="event.preventDefault(); this.classList.add('active')" ondragleave="this.classList.remove('active')" ondrop="dropEmail(event, '${z}')">
            <div class="drop-zone-title">
              ${zoneIcons[z]} ${zoneLabels[z]}
              <span class="drop-zone-count" id="count-${z}">${emails.filter(e => answers[e.from + e.subject] === z).length}</span>
            </div>
            <div class="email-list" id="list-${z}"></div>
          </div>
        `).join('')}
      </div>
      <div class="card" style="margin-top:16px;">
        <div class="card-title">Inbox (${emails.filter(e => !answers[e.from + e.subject]).length} remaining)</div>
        <div class="email-list" id="inbox-list">
          ${emails.filter(e => !answers[e.from + e.subject]).map(e => `
            <div class="email-card" draggable="true" ondragstart="dragEmail(event, '${e.from + e.subject}')">
              <div class="email-from">${e.from}</div>
              <div class="email-subject">${e.subject}</div>
              <div class="email-preview">${e.body.substring(0, 60)}...</div>
              <span class="email-category cat-${e.category}">${e.category.toUpperCase()}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <button class="btn btn-primary" style="margin-top:16px; width:100%;" onclick="window.vaScoreAction('finish')">Finish & Score</button>
    </div>
    <script>
      function dragEmail(e, id) { e.dataTransfer.setData('text', id); e.target.classList.add('dragging'); }
      function dropEmail(e, zone) { e.preventDefault(); e.currentTarget.classList.remove('active'); const id = e.dataTransfer.getData('text'); window.vaInboxAction(id, zone); }
      document.querySelectorAll('.email-card').forEach(c => c.addEventListener('dragend', () => c.classList.remove('dragging')));
    </script>
  `;
}