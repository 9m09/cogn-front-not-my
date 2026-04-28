function renderAllocationDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Allocation Dashboard', 'Overview of housing allocations and unit availability')}
    ${statsGrid([
      {icon:'✅',label:'Active Allocations',value:2,color:'green'},
      {icon:'🔄',label:'Pending Allocation',value:4,color:'amber'},
      {icon:'🏠',label:'Available Units',value:2,color:'blue'},
      {icon:'📋',label:'Eligible Apps',value:6,color:'amber'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Recent Allocations</div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Alloc ID</th><th>Application</th><th>Unit</th><th>Status</th></tr></thead>
            <tbody>${MOCK.allocations.map(a=>`<tr>
              <td class="td-mono">${a.id}</td>
              <td class="td-mono">${a.application}</td>
              <td class="td-mono">${a.unit}</td>
              <td>${statusBadge(a.status)}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Available Units</div>
        ${MOCK.units.filter(u=>u.status==='AVAILABLE').map(u=>`
          <div style="padding:12px;background:var(--surface);border-radius:var(--radius);margin-bottom:8px">
            <div class="flex items-center">
              <div>
                <div style="font-weight:600;font-size:13px">${u.id}</div>
                <div style="font-size:11px;color:var(--text3)">${u.location} · ${u.type} · Cap: ${u.capacity}</div>
              </div>
              <button class="btn btn-primary btn-sm ml-auto" onclick="navigateTo('allocation-allocate')">Assign</button>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
}

function renderAllocationAllocate(c) {
  c.innerHTML = `
    ${pageHeader('Allocate Housing', 'Assign eligible citizens to available housing units')}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">New Allocation</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="form-group">
            <label class="form-label">Select Application (Eligible)</label>
            <select class="form-select">
              ${MOCK.applications.filter(a=>a.status==='APPROVED').map(a=>`<option>${a.id} — ${a.citizen}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Select Housing Unit</label>
            <select class="form-select">
              ${MOCK.units.filter(u=>u.status==='AVAILABLE').map(u=>`<option>${u.id} — ${u.location} (${u.type})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Allocation Date</label>
            <input class="form-input" type="date" value="2025-03-15" />
          </div>
          <div class="form-group">
            <label class="form-label">Officer ID</label>
            <input class="form-input" type="text" value="USR-002 — Vikram Singh" readonly style="opacity:.7" />
          </div>
          <div class="form-group">
            <label class="form-label">Remarks</label>
            <textarea class="form-textarea" placeholder="Allocation notes..."></textarea>
          </div>
          <button class="btn btn-primary" onclick="submitAllocation()">Confirm Allocation →</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">Allocation Preview</div>
        <div style="background:var(--surface);border-radius:var(--radius);padding:16px;margin-bottom:12px">
          <div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);margin-bottom:8px">CITIZEN</div>
          <div style="font-weight:700;font-size:15px">Rahul Desai</div>
          <div style="font-size:12px;color:var(--text2)">APP-0040 · Pradhan Mantri Awas Yojana</div>
        </div>
        <div style="font-size:20px;text-align:center;color:var(--amber);margin:8px 0">⬇</div>
        <div style="background:var(--surface);border-radius:var(--radius);padding:16px">
          <div style="font-family:var(--font-mono);font-size:11px;color:var(--text3);margin-bottom:8px">UNIT</div>
          <div style="font-weight:700;font-size:15px">UNIT-101</div>
          <div style="font-size:12px;color:var(--text2)">Sector 12, Delhi · Apartment · Cap: 4</div>
        </div>
        <div class="badge badge-green mt-3 w-full" style="justify-content:center;padding:8px">
          ✅ Unit Available for Allocation
        </div>
      </div>
    </div>`;
}

function submitAllocation() {
  showToast('Allocation ALLOC-004 created successfully!', 'success');
  navigateTo('allocation-table');
}

function renderAllocationTable(c) {
  c.innerHTML = `
    ${pageHeader('Allocations Table', 'View all housing allocation records')}
    ${tableCard('All Allocations',
      ['Alloc ID','Application','Unit','Officer','Date','Status','Action'],
      MOCK.allocations.map(a=>`<tr>
        <td class="td-mono">${a.id}</td>
        <td class="td-mono">${a.application}</td>
        <td class="td-mono">${a.unit}</td>
        <td>${a.officer}</td>
        <td class="td-mono">${a.date}</td>
        <td>${statusBadge(a.status)}</td>
        <td><button class="btn btn-ghost btn-sm">View</button></td>
      </tr>`).join('')
    )}`;
}