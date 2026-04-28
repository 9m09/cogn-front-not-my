function renderOfficerDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Officer Dashboard', 'Housing Officer — Application processing & unit management')}
    ${statsGrid([
      {icon:'📋',label:'Total Apps',value:48,color:'amber'},
      {icon:'⏳',label:'Pending Review',value:12,color:'blue'},
      {icon:'✅',label:'Approved Today',value:5,color:'green'},
      {icon:'🏠',label:'Units Available',value:8,color:'amber'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Recent Applications</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Citizen</th><th>Status</th><th></th></tr></thead>
            <tbody>${MOCK.applications.slice(0,4).map(a=>`<tr>
              <td class="td-mono">${a.id}</td>
              <td>${a.citizen}</td>
              <td>${statusBadge(a.status)}</td>
              <td><button class="btn btn-ghost btn-sm" onclick="navigateTo('officer-applications')">View</button></td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <button class="btn btn-ghost w-full mt-3 btn-sm" onclick="navigateTo('officer-applications')">View All Applications →</button>
      </div>
      <div class="card">
        <div class="card-title">Unit Availability</div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${MOCK.units.slice(0,4).map(u=>`
            <div style="display:flex;align-items:center;justify-content:space-between;padding:10px;background:var(--surface);border-radius:var(--radius)">
              <div>
                <div style="font-size:13px;font-weight:600">${u.id}</div>
                <div style="font-size:11px;color:var(--text3)">${u.location}</div>
              </div>
              ${statusBadge(u.status)}
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderOfficerApplications(c) {
  c.innerHTML = `
    ${pageHeader('Applications', 'Review and process housing applications',
      `<button class="btn btn-primary btn-sm" onclick="navigateTo('officer-eligibility')">+ Run Eligibility Check</button>`
    )}
    <div class="search-bar">
      <span>🔍</span>
      <input type="text" placeholder="Search by Citizen Name or App ID..." oninput="filterApps(this.value)" />
    </div>
    ${tableCard('All Applications',
      ['App ID','Citizen','Program','Submitted','Status','Actions'],
      MOCK.applications.map(a=>`<tr id="app-row-${a.id}">
        <td class="td-mono">${a.id}</td>
        <td><strong>${a.citizen}</strong></td>
        <td>${a.program}</td>
        <td class="td-mono">${a.date}</td>
        <td>${statusBadge(a.status)}</td>
        <td class="flex gap-1">
          <button class="btn btn-success btn-sm" onclick="updateAppStatus('${a.id}','APPROVED')">Approve</button>
          <button class="btn btn-danger btn-sm" onclick="updateAppStatus('${a.id}','REJECTED')">Reject</button>
          <button class="btn btn-ghost btn-sm" onclick="openAppDetailModal('${a.id}')">Detail</button>
        </td>
      </tr>`).join('')
    )}`;
}

function filterApps(q) {
  MOCK.applications.forEach(a => {
    const row = document.getElementById('app-row-' + a.id);
    if (row) row.style.display = (!q || a.citizen.toLowerCase().includes(q.toLowerCase()) || a.id.includes(q)) ? '' : 'none';
  });
}

function updateAppStatus(id, status) {
  const app = MOCK.applications.find(a => a.id === id);
  if (app) { app.status = status; navigateTo('officer-applications'); showToast(`${id} status updated to ${status}`, 'success'); }
}

function renderOfficerEligibility(c) {
  c.innerHTML = `
    ${pageHeader('Eligibility Check', 'Validate citizen eligibility for housing programs')}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">New Eligibility Check</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="form-group">
            <label class="form-label">Application ID</label>
            <select class="form-select">
              ${MOCK.applications.filter(a=>a.status==='PENDING'||a.status==='UNDER_REVIEW').map(a=>`<option>${a.id} — ${a.citizen}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Income Verified</label>
            <select class="form-select"><option>Yes</option><option>No</option><option>Pending</option></select>
          </div>
          <div class="form-group">
            <label class="form-label">Documents Complete</label>
            <select class="form-select"><option>Yes</option><option>No — Incomplete</option></select>
          </div>
          <div class="form-group">
            <label class="form-label">Eligibility Result</label>
            <select class="form-select" id="elig-result">
              <option value="ELIGIBLE">ELIGIBLE</option>
              <option value="NOT_ELIGIBLE">NOT ELIGIBLE</option>
              <option value="CONDITIONAL">CONDITIONAL</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Notes</label>
            <textarea class="form-textarea" placeholder="Enter eligibility notes..."></textarea>
          </div>
          <button class="btn btn-primary" onclick="submitEligibilityCheck()">Submit Check</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Recent Checks</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>App ID</th><th>Result</th><th>Date</th></tr></thead>
            <tbody>
              <tr><td class="td-mono">APP-0040</td><td>${statusBadge('APPROVED')}</td><td class="td-mono">2025-03-11</td></tr>
              <tr><td class="td-mono">APP-0039</td><td>${statusBadge('REJECTED')}</td><td class="td-mono">2025-03-09</td></tr>
              <tr><td class="td-mono">APP-0038</td><td>${statusBadge('PENDING')}</td><td class="td-mono">2025-03-07</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

function submitEligibilityCheck() {
  showToast('Eligibility check submitted successfully', 'success');
}

function renderOfficerUnits(c) {
  c.innerHTML = `
    ${pageHeader('Housing Units', 'View and manage all housing units',
      `<button class="btn btn-primary btn-sm" onclick="openAddUnitModal()">+ Add Unit</button>`
    )}
    ${tableCard('All Units',
      ['Unit ID','Location','Type','Capacity','Status','Action'],
      MOCK.units.map(u=>`<tr>
        <td class="td-mono">${u.id}</td>
        <td>${u.location}</td>
        <td><span class="badge badge-grey">${u.type}</span></td>
        <td>${u.capacity}</td>
        <td>${statusBadge(u.status)}</td>
        <td><button class="btn btn-ghost btn-sm" onclick="showToast('Unit details opened','info')">View</button></td>
      </tr>`).join('')
    )}`;
}