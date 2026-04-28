function statusBadge(status) {
  const map = {
    PENDING:'badge-amber', APPROVED:'badge-green', REJECTED:'badge-red',
    UNDER_REVIEW:'badge-blue', ACTIVE:'badge-green', COMPLETED:'badge-grey',
    AVAILABLE:'badge-green', OCCUPIED:'badge-amber', MAINTENANCE:'badge-red',
    IN_PROGRESS:'badge-blue', PLANNING:'badge-grey', PASS:'badge-green',
    FAIL:'badge-red', INACTIVE:'badge-red', PLANNING:'badge-grey',
  };
  return `<span class="badge ${map[status]||'badge-grey'}">${status.replace('_',' ')}</span>`;
}

function pageHeader(title, desc, actions='') {
  return `<div class="page-header flex items-center">
    <div><h1>${title}</h1><p>${desc}</p></div>
    <div class="ml-auto flex gap-2">${actions}</div>
  </div>`;
}

function statsGrid(stats) {
  return `<div class="grid-4 mb-4">${stats.map(s=>`
    <div class="stat-card ${s.color||'amber'}">
      <div class="stat-icon">${s.icon}</div>
      <div class="stat-value" style="color:var(--${s.color||'amber'})">${s.value}</div>
      <div class="stat-label">${s.label}</div>
      ${s.delta?`<div class="stat-delta text-green">${s.delta}</div>`:''}
    </div>`).join('')}</div>`;
}

function tableCard(title, headers, rows, actions='') {
  return `<div class="card">
    <div class="flex items-center mb-4">
      <div class="card-title" style="margin:0;border:none;padding:0">${title}</div>
      <div class="ml-auto flex gap-2">${actions}</div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}
