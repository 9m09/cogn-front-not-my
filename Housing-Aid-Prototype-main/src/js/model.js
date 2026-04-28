function openModal(html) {
  const c = document.getElementById('modal-container');
  c.innerHTML = `<div class="modal-overlay" onclick="closeModal(event,this)">${html}</div>`;
}
function closeModal(e, overlay) { if (e.target === overlay) overlay.remove(); }
function closeModalForced() { document.getElementById('modal-container').innerHTML = ''; }

function openAppDetailModal(id) {
  const app = MOCK.applications.find(a => a.id === id);
  if (!app) return;
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">Application Detail</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
      ${profileField('Application ID', `<span class="text-mono">${app.id}</span>`)}
      ${profileField('Citizen', app.citizen)}
      ${profileField('Program', app.program)}
      ${profileField('Submitted', app.date)}
      ${profileField('Status', statusBadge(app.status))}
      ${profileField('Officer', 'Vikram Singh')}
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Close</button>
      <button class="btn btn-success" onclick="updateAppStatus('${id}','APPROVED');closeModalForced()">Approve</button>
      <button class="btn btn-danger" onclick="updateAppStatus('${id}','REJECTED');closeModalForced()">Reject</button>
    </div>
  </div>`);
}

function openAddUnitModal() {
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">Add Housing Unit</div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="form-group"><label class="form-label">Location</label><input class="form-input" placeholder="Sector 12, Delhi" /></div>
      <div class="form-group"><label class="form-label">Unit Type</label>
        <select class="form-select"><option>Apartment</option><option>Shelter</option></select></div>
      <div class="form-group"><label class="form-label">Capacity</label><input class="form-input" type="number" placeholder="4" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Cancel</button>
      <button class="btn btn-primary" onclick="showToast('Unit added successfully','success');closeModalForced()">Add Unit</button>
    </div>
  </div>`);
}

function openAddProjectModal() {
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">New Housing Project</div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="form-group"><label class="form-label">Project Title</label><input class="form-input" placeholder="Block D Construction" /></div>
      <div class="form-group"><label class="form-label">Description</label><textarea class="form-textarea" placeholder="Project description..."></textarea></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">Start Date</label><input class="form-input" type="date" /></div>
        <div class="form-group"><label class="form-label">End Date</label><input class="form-input" type="date" /></div>
      </div>
      <div class="form-group"><label class="form-label">Budget (₹ Cr)</label><input class="form-input" type="number" placeholder="2.5" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Cancel</button>
      <button class="btn btn-primary" onclick="showToast('Project created','success');closeModalForced()">Create Project</button>
    </div>
  </div>`);
}

function openAddResourceModal() {
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">Add Resource</div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="form-group"><label class="form-label">Project</label>
        <select class="form-select">${MOCK.projects.map(p=>`<option>${p.id} — ${p.title}</option>`).join('')}</select></div>
      <div class="form-group"><label class="form-label">Resource Type</label>
        <select class="form-select"><option>Funds</option><option>Materials</option><option>Equipment</option></select></div>
      <div class="form-group"><label class="form-label">Quantity / Amount</label><input class="form-input" placeholder="e.g., ₹1.2 Cr or 300 MT Steel" /></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Cancel</button>
      <button class="btn btn-primary" onclick="showToast('Resource added','success');closeModalForced()">Add Resource</button>
    </div>
  </div>`);
}

function openAddComplianceModal() {
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">New Compliance Record</div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="form-group"><label class="form-label">Entity ID</label><input class="form-input" placeholder="APP-0041 / UNIT-101 / PROJ-001" /></div>
      <div class="form-group"><label class="form-label">Type</label>
        <select class="form-select"><option>Application</option><option>Unit</option><option>Project</option></select></div>
      <div class="form-group"><label class="form-label">Result</label>
        <select class="form-select"><option>PASS</option><option>FAIL</option><option>PENDING</option></select></div>
      <div class="form-group"><label class="form-label">Notes</label><textarea class="form-textarea" placeholder="Compliance notes..."></textarea></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Cancel</button>
      <button class="btn btn-primary" onclick="showToast('Compliance record created','success');closeModalForced()">Create Record</button>
    </div>
  </div>`);
}

function openAddUserModal() {
  openModal(`<div class="modal">
    <button class="modal-close" onclick="closeModalForced()">✕</button>
    <div class="modal-title">Add User</div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" placeholder="Neha Verma" /></div>
      <div class="form-group"><label class="form-label">Email</label><input class="form-input" type="email" placeholder="neha@gov.in" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input class="form-input" placeholder="+91 99999 00000" /></div>
      <div class="form-group"><label class="form-label">Role</label>
        <select class="form-select"><option>CITIZEN</option><option>OFFICER</option><option>MANAGER</option><option>COMPLIANCE</option><option>AUDITOR</option><option>ADMIN</option></select></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" onclick="closeModalForced()">Cancel</button>
      <button class="btn btn-primary" onclick="showToast('User USR-007 created','success');closeModalForced()">Create User</button>
    </div>
  </div>`);
}