function renderAuditorDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Government Auditor Dashboard', 'Review housing program compliance and utilization')}
    ${statsGrid([
      {icon:'📊',label:'Reports Generated',value:12,color:'amber'},
      {icon:'🔍',label:'Programs Reviewed',value:3,color:'blue'},
      {icon:'✅',label:'Compliant Units',value:4,color:'green'},
      {icon:'⚠️',label:'Issues Flagged',value:2,color:'red'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Program Utilization</div>
        ${kpiRow('Pradhan Mantri Awas Yojana', 82, 'green')}
        ${kpiRow('Rajiv Awas Yojana', 67, 'amber')}
        ${kpiRow('Urban Shelter Scheme', 91, 'green')}
        ${kpiRow('Affordable Housing Mission', 45, 'red')}
      </div>
      <div class="card">
        <div class="card-title">Recent Compliance Reports</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${[{title:'Q1 2025 Application Audit',date:'2025-03-10',status:'PASS'},
             {title:'Unit Allocation Review',date:'2025-03-01',status:'PASS'},
             {title:'Budget Utilization Report',date:'2025-02-20',status:'FAIL'},
          ].map(r=>`
            <div style="padding:10px;background:var(--surface);border-radius:var(--radius);display:flex;align-items:center;gap:10px">
              <div style="flex:1">
                <div style="font-size:13px;font-weight:600">${r.title}</div>
                <div style="font-size:11px;color:var(--text3)">${r.date}</div>
              </div>
              ${statusBadge(r.status)}
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderAuditorReports(c) {
  const reports = [
    {id:'RPT-001',scope:'Application',metrics:'Approval Rate: 78%, Avg Processing: 4.2 days',date:'2025-03-10'},
    {id:'RPT-002',scope:'Unit',metrics:'Occupancy: 60%, Available: 2, Maintenance: 1',date:'2025-03-01'},
    {id:'RPT-003',scope:'Project',metrics:'On-track: 1, Delayed: 1, Completed: 1',date:'2025-02-20'},
    {id:'RPT-004',scope:'Compliance',metrics:'Pass: 50%, Fail: 25%, Pending: 25%',date:'2025-02-10'},
  ];
  c.innerHTML = `
    ${pageHeader('Reports & Analytics', 'Generate and view housing program reports',
      `<button class="btn btn-primary btn-sm" onclick="showToast('Generating report...','info')">⬇ Generate Report</button>`
    )}
    <div class="grid-2 mb-4">
      <div class="card">
        <div class="card-title">Generate New Report</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="form-group">
            <label class="form-label">Report Scope</label>
            <select class="form-select">
              <option>Application Analysis</option>
              <option>Unit Utilization</option>
              <option>Project Performance</option>
              <option>Compliance Summary</option>
              <option>Full Program Report</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Period</label>
            <select class="form-select">
              <option>Q1 2025</option>
              <option>Q4 2024</option>
              <option>Annual 2024</option>
              <option>Custom Range</option>
            </select>
          </div>
          <button class="btn btn-primary" onclick="showToast('Report generated and saved','success')">Generate →</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Key Metrics Snapshot</div>
        ${kpiRow('Overall Program Efficiency', 76, 'green')}
        ${kpiRow('Budget Utilization', 65, 'amber')}
        ${kpiRow('Citizen Satisfaction (est.)', 88, 'green')}
      </div>
    </div>
    ${tableCard('Saved Reports',
      ['Report ID','Scope','Metrics','Generated','Action'],
      reports.map(r=>`<tr>
        <td class="td-mono">${r.id}</td>
        <td><span class="badge badge-grey">${r.scope}</span></td>
        <td style="font-size:12px;color:var(--text2);max-width:220px">${r.metrics}</td>
        <td class="td-mono">${r.date}</td>
        <td class="flex gap-1">
          <button class="btn btn-ghost btn-sm" onclick="showToast('Opening report...','info')">View</button>
          <button class="btn btn-ghost btn-sm" onclick="showToast('Downloading...','info')">⬇</button>
        </td>
      </tr>`).join('')
    )}`;
}

function renderAuditorReview(c) {
  c.innerHTML = `
    ${pageHeader('Program Review', 'Comprehensive review of housing program data')}
    <div class="grid-3">
      ${[
        {label:'Total Applications',value:'48',sub:'↑ 12% this quarter',color:'amber'},
        {label:'Approved',value:'32',sub:'66.7% approval rate',color:'green'},
        {label:'Rejected',value:'10',sub:'20.8% rejection rate',color:'red'},
        {label:'Pending',value:'6',sub:'Under review',color:'blue'},
        {label:'Units Occupied',value:'3/5',sub:'60% occupancy',color:'amber'},
        {label:'Budget Used',value:'₹8.8Cr',sub:'of ₹13.4Cr total',color:'green'},
      ].map(s=>`
        <div class="stat-card ${s.color}">
          <div class="stat-value" style="font-size:24px;color:var(--${s.color})">${s.value}</div>
          <div class="stat-label">${s.label}</div>
          <div class="stat-delta" style="color:var(--text2)">${s.sub}</div>
        </div>`).join('')}
    </div>`;
}