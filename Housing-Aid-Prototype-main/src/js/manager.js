function renderManagerDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Program Manager Console', 'Oversee projects, resources, and program performance')}
    ${statsGrid([
      {icon:'🏗',label:'Active Projects',value:2,color:'blue'},
      {icon:'💰',label:'Total Budget',value:'₹13.4Cr',color:'amber'},
      {icon:'🏢',label:'Units Managed',value:5,color:'green'},
      {icon:'📦',label:'Resources',value:18,color:'amber'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Project Overview</div>
        ${MOCK.projects.map(p=>`
          <div style="padding:12px 0;border-bottom:1px solid var(--border)">
            <div class="flex items-center mb-2">
              <strong style="font-size:13px">${p.title}</strong>
              <span class="ml-auto">${statusBadge(p.status)}</span>
            </div>
            <div class="flex gap-4" style="font-size:11px;color:var(--text3)">
              <span>Budget: <span style="color:var(--amber)">${p.budget}</span></span>
              <span>End: ${p.end}</span>
            </div>
          </div>`).join('')}
      </div>
      <div class="card">
        <div class="card-title">KPI Dashboard</div>
        ${kpiRow('Application Approval Rate', 78, 'green')}
        ${kpiRow('Allocation Success Rate', 91, 'green')}
        ${kpiRow('Budget Utilization', 65, 'amber')}
        ${kpiRow('Compliance Adherence', 84, 'blue')}
        ${kpiRow('Units Occupied', 60, 'amber')}
      </div>
    </div>`;
}

function kpiRow(label, val, color) {
  return `<div style="margin-bottom:14px">
    <div class="flex items-center mb-1">
      <span style="font-size:12px;color:var(--text2)">${label}</span>
      <span class="ml-auto text-mono" style="font-size:11px;color:var(--${color})">${val}%</span>
    </div>
    <div class="progress-bar-wrap">
      <div class="progress-bar-fill" style="width:${val}%;background:var(--${color})"></div>
    </div>
  </div>`;
}

function renderManagerProjects(c) {
  c.innerHTML = `
    ${pageHeader('Housing Projects', 'Manage construction and renovation projects',
      `<button class="btn btn-primary btn-sm" onclick="openAddProjectModal()">+ New Project</button>`
    )}
    ${tableCard('All Projects',
      ['Project ID','Title','Start','End','Budget','Status','Action'],
      MOCK.projects.map(p=>`<tr>
        <td class="td-mono">${p.id}</td>
        <td><strong>${p.title}</strong></td>
        <td class="td-mono">${p.start}</td>
        <td class="td-mono">${p.end}</td>
        <td style="color:var(--amber);font-family:var(--font-mono)">${p.budget}</td>
        <td>${statusBadge(p.status)}</td>
        <td><button class="btn btn-ghost btn-sm" onclick="showToast('Project details','info')">View</button></td>
      </tr>`).join('')
    )}`;
}

function renderManagerResources(c) {
  const resources = [
    {id:'RES-001',project:'PROJ-001',type:'Funds',quantity:'₹2.1 Cr',status:'ALLOCATED'},
    {id:'RES-002',project:'PROJ-001',type:'Materials',quantity:'500 MT Steel',status:'DELIVERED'},
    {id:'RES-003',project:'PROJ-003',type:'Funds',quantity:'₹3.8 Cr',status:'ALLOCATED'},
    {id:'RES-004',project:'PROJ-003',type:'Materials',quantity:'200 MT Cement',status:'IN_TRANSIT'},
    {id:'RES-005',project:'PROJ-004',type:'Funds',quantity:'₹0.5 Cr',status:'ALLOCATED'},
  ];
  c.innerHTML = `
    ${pageHeader('Resources', 'Track funds and materials across projects',
      `<button class="btn btn-primary btn-sm" onclick="openAddResourceModal()">+ Add Resource</button>`
    )}
    ${tableCard('Resource Inventory',
      ['Resource ID','Project','Type','Quantity','Status','Action'],
      resources.map(r=>`<tr>
        <td class="td-mono">${r.id}</td>
        <td class="td-mono">${r.project}</td>
        <td><span class="badge badge-grey">${r.type}</span></td>
        <td style="font-family:var(--font-mono)">${r.quantity}</td>
        <td>${statusBadge(r.status)}</td>
        <td><button class="btn btn-ghost btn-sm">Edit</button></td>
      </tr>`).join('')
    )}`;
}

function renderManagerUnits(c) { renderOfficerUnits(c); }

function renderManagerReports(c) { renderAuditorReports(c); }