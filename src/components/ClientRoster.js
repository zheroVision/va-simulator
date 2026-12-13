export function renderClientRoster(personas, unlocked) {
  return `
    <div class="card">
      <div class="card-title">Choose Your Client</div>
      <div class="client-grid">
        ${personas.map(p => `
          <div class="client-card ${!unlocked.includes(p.id) ? 'locked' : ''}" data-id="${p.id}">
            <div class="client-avatar" style="background:${p.color};">${p.avatar}</div>
            <div class="client-name">${p.name}</div>
            <div class="client-meta">
              <span class="badge">${p.company}</span>
              <span class="badge">${p.archetype}</span>
              <span class="badge badge-diff">Difficulty ${p.difficulty}/5</span>
            </div>
            ${!unlocked.includes(p.id) ? '<div class="lock-overlay">🔒</div>' : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}