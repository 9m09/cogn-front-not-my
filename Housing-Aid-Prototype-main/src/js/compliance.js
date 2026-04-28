function renderComplianceDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Compliance Dashboard', 'Monitor policy adherence and audit status')}
    ${statsGrid([
      {icon:'✅',label:'Passed',value:2,color:'green'},
      {icon:'❌',label:'Failed',value:1,color:'red'},
      {icon:'⏳',label:'Pending',value:1,color:'amber'},
      {icon:'🔍',label:'Audits Open',value:2,color:'blue'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Compliance Records</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Entity</th><th>Type</th><th>Result</th></tr></thead>
            <tbody>${MOCK.compliance.map(r=>`<tr>
              <td class="td-mono">${r.id}</td>
              <td class="td-mono">${r.entity}</td>
              <td><span class="badge badge-grey">${r.type}</span></td>
              <td>${statusBadge(r.result)}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Compliance Health</div>
        ${kpiRow('Application Compliance', 75, 'amber')}
        ${kpiRow('Unit Occupancy Rules', 100, 'green')}
        ${kpiRow('Budget Compliance', 67, 'amber')}
        ${kpiRow('Documentation Rate', 82, 'blue')}
      </div>
    </div>`;
}

function renderComplianceRecords(c) {
  c.innerHTML = `
    ${pageHeader('Compliance Records', 'All compliance checks and their results',
      `<button class="btn btn-primary btn-sm" onclick="openAddComplianceModal()">+ New Record</button>`
    )}
    ${tableCard('Compliance Records',
      ['ID','Entity','Type','Result','Date','Notes','Action'],
      MOCK.compliance.map(r=>`<tr>
        <td class="td-mono">${r.id}</td>
        <td class="td-mono">${r.entity}</td>
        <td><span class="badge badge-grey">${r.type}</span></td>
        <td>${statusBadge(r.result)}</td>
        <td class="td-mono">${r.date}</td>
        <td style="font-size:12px;color:var(--text2);max-width:180px">${r.notes}</td>
        <td><button class="btn btn-ghost btn-sm">Edit</button></td>
      </tr>`).join('')
    )}`;
}

function renderComplianceAudits(c) {
  const audits = [
    {id:'AUD-001',officer:'Meena Joshi',scope:'Applications Q1 2025',findings:'2 irregularities found',date:'2025-03-10',status:'OPEN'},
    {id:'AUD-002',officer:'Meena Joshi',scope:'Unit Allocation 2024',findings:'All clear',date:'2025-02-20',status:'CLOSED'},
    {id:'AUD-003',officer:'Arun Kumar',scope:'Budget Utilization',findings:'Overrun on PROJ-001',date:'2025-03-08',status:'OPEN'},
  ];
  c.innerHTML = `
    ${pageHeader('Audits', 'Review and manage compliance audits')}
    ${tableCard('Audit Records',
      ['Audit ID','Officer','Scope','Findings','Date','Status','Action'],
      audits.map(a=>`<tr>
        <td class="td-mono">${a.id}</td>
        <td>${a.officer}</td>
        <td>${a.scope}</td>
        <td style="font-size:12px;color:var(--text2)">${a.findings}</td>
        <td class="td-mono">${a.date}</td>
        <td>${statusBadge(a.status)}</td>
        <td><button class="btn btn-ghost btn-sm">View</button></td>
      </tr>`).join('')
    )}`;
}

function renderComplianceNewAudit(c) {
  c.innerHTML = `
    ${pageHeader('New Audit', 'Initiate a compliance audit')}
    <div style="max-width:560px">
      <div class="card">
        <div class="card-title">Audit Details</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="form-group">
            <label class="form-label">Scope</label>
            <select class="form-select">
              <option>Housing Applications</option>
              <option>Unit Allocations</option>
              <option>Project Budget</option>
              <option>Resource Utilization</option>
              <option>Full Program Audit</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Date Range From</label>
            <input class="form-input" type="date" />
          </div>
          <div class="form-group">
            <label class="form-label">Date Range To</label>
            <input class="form-input" type="date" />
          </div>
          <div class="form-group">
            <label class="form-label">Initial Findings</label>
            <textarea class="form-textarea" placeholder="Describe initial audit scope and observations..."></textarea>
          </div>
          <div class="flex gap-2">
            <button class="btn btn-ghost" onclick="navigateTo('compliance-audits')">Cancel</button>
            <button class="btn btn-primary" onclick="showToast('Audit AUD-004 initiated','success');navigateTo('compliance-audits')">Initiate Audit</button>
          </div>
        </div>
      </div>
    </div>`;
}