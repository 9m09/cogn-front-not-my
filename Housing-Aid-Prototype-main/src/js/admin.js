function renderAdminDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Administrator Panel', 'Full system control — users, workflows, and reporting')}
    ${statsGrid([
      {icon:'👥',label:'Total Users',value:6,color:'amber'},
      {icon:'⚙️',label:'Active Workflows',value:3,color:'blue'},
      {icon:'📋',label:'Audit Logs (24h)',value:15,color:'green'},
      {icon:'🔔',label:'Pending Alerts',value:4,color:'red'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">System Users</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead>
            <tbody>${MOCK.users.slice(0,4).map(u=>`<tr>
              <td><strong>${u.name}</strong></td>
              <td><span class="badge badge-grey">${u.role}</span></td>
              <td>${statusBadge(u.status)}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <button class="btn btn-ghost w-full mt-3 btn-sm" onclick="navigateTo('admin-users')">Manage All Users →</button>
      </div>
      <div class="card">
        <div class="card-title">Recent Audit Log</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>User</th><th>Action</th><th>Resource</th><th>Time</th></tr></thead>
            <tbody>${MOCK.auditLogs.slice(0,4).map(l=>`<tr>
              <td style="font-size:12px">${l.user}</td>
              <td><span class="badge badge-grey" style="font-size:9px">${l.action}</span></td>
              <td class="td-mono">${l.resource}</td>
              <td class="td-mono">${l.timestamp.split(' ')[1]}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <button class="btn btn-ghost w-full mt-3 btn-sm" onclick="navigateTo('admin-logs')">View Full Log →</button>
      </div>
    </div>`;
}

function renderAdminUsers(c) {
  c.innerHTML = `
    ${pageHeader('User Management', 'Create, edit, and manage system users',
      `<button class="btn btn-primary btn-sm" onclick="openAddUserModal()">+ Add User</button>`
    )}
    <div class="search-bar">
      <span>🔍</span>
      <input type="text" placeholder="Search users by name or email..." />
    </div>
    ${tableCard('All Users',
      ['User ID','Name','Role','Email','Status','Actions'],
      MOCK.users.map(u=>`<tr>
        <td class="td-mono">${u.id}</td>
        <td><strong>${u.name}</strong></td>
        <td><span class="badge badge-grey">${u.role}</span></td>
        <td style="font-size:12px;color:var(--text2)">${u.email}</td>
        <td>${statusBadge(u.status)}</td>
        <td class="flex gap-1">
          <button class="btn btn-ghost btn-sm" onclick="showToast('Edit user opened','info')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="showToast('User deactivated','info')">Deactivate</button>
        </td>
      </tr>`).join('')
    )}`;
}

function renderAdminWorkflows(c) {
  const workflows = [
    {name:'Application Submission → Eligibility Check', steps:4, status:'ACTIVE'},
    {name:'Eligibility Approval → Allocation Assignment', steps:3, status:'ACTIVE'},
    {name:'Allocation Complete → Unit Update', steps:2, status:'ACTIVE'},
    {name:'Compliance Fail → Officer Notification', steps:3, status:'INACTIVE'},
  ];
  c.innerHTML = `
    ${pageHeader('Workflow Configuration', 'Manage and configure system workflows')}
    <div style="display:flex;flex-direction:column;gap:12px">
      ${workflows.map(w=>`
        <div class="card" style="display:flex;align-items:center;gap:16px">
          <div style="flex:1">
            <div style="font-weight:600;margin-bottom:4px">${w.name}</div>
            <div style="font-size:12px;color:var(--text3)">${w.steps} steps</div>
          </div>
          ${statusBadge(w.status)}
          <button class="btn btn-ghost btn-sm" onclick="showToast('Workflow editor opened','info')">Configure</button>
          <button class="btn btn-ghost btn-sm" onclick="showToast('Workflow toggled','info')">${w.status==='ACTIVE'?'Disable':'Enable'}</button>
        </div>`).join('')}
    </div>`;
}

function renderAdminLogs(c) {
  c.innerHTML = `
    ${pageHeader('Audit Logs', 'Immutable record of all system actions')}
    <div class="search-bar">
      <span>🔍</span>
      <input type="text" placeholder="Filter by user, action, or resource..." />
    </div>
    ${tableCard('System Audit Trail',
      ['Log ID','User','Action','Resource','Timestamp'],
      MOCK.auditLogs.map(l=>`<tr>
        <td class="td-mono">${l.id}</td>
        <td>${l.user}</td>
        <td><span class="badge ${l.action==='DELETE'?'badge-red':l.action==='CREATE'?'badge-green':'badge-blue'}">${l.action}</span></td>
        <td class="td-mono">${l.resource}</td>
        <td class="td-mono">${l.timestamp}</td>
      </tr>`).join('')
    )}`;
}

function renderAdminReports(c) { renderAuditorReports(c); }