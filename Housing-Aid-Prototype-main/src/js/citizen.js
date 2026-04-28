function renderCitizenDashboard(c) {
  c.innerHTML = `
    ${pageHeader('Welcome, ' + STATE.user.name.split(' ')[0], 'Track your housing application and profile')}
    ${statsGrid([
      {icon:'📄',label:'Applications',value:2,color:'amber'},
      {icon:'✅',label:'Approved',value:1,color:'green'},
      {icon:'📁',label:'Documents',value:3,color:'blue'},
      {icon:'🔔',label:'Alerts',value:2,color:'red'},
    ])}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Application Status</div>
        ${statusTimeline()}
      </div>
      <div class="card">
        <div class="card-title">Quick Actions</div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-primary" onclick="navigateTo('citizen-apply')">📋 Apply for Housing</button>
          <button class="btn btn-ghost" onclick="navigateTo('citizen-docs')">📁 Upload Documents</button>
          <button class="btn btn-ghost" onclick="navigateTo('citizen-track')">🔍 Track Application</button>
        </div>
        <div class="card-title mt-4" style="margin-bottom:12px">Profile Summary</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${profileField('Name', STATE.user.name)}
          ${profileField('Email', STATE.user.email)}
          ${profileField('Status', '<span class="badge badge-green">VERIFIED</span>')}
          ${profileField('Citizen ID', 'CIT-2041')}
        </div>
      </div>
    </div>`;
}

function profileField(label, value) {
  return `<div><div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px">${label}</div>
  <div style="font-size:13px;font-weight:500">${value}</div></div>`;
}

function statusTimeline() {
  return `<div class="timeline">
    <div class="timeline-item">
      <div class="timeline-line-wrap"><div class="timeline-dot" style="background:var(--green)"></div><div class="timeline-vert"></div></div>
      <div class="timeline-content">
        <div class="timeline-time">Mar 12, 2025 — 14:22</div>
        <div class="timeline-title">Application Submitted</div>
        <div class="timeline-desc">APP-0041 submitted for Pradhan Mantri Awas Yojana</div>
      </div>
    </div>
    <div class="timeline-item">
      <div class="timeline-line-wrap"><div class="timeline-dot" style="background:var(--amber)"></div><div class="timeline-vert"></div></div>
      <div class="timeline-content">
        <div class="timeline-time">Mar 13, 2025</div>
        <div class="timeline-title">Eligibility Check In Progress</div>
        <div class="timeline-desc">Officer Vikram Singh is reviewing your documents</div>
      </div>
    </div>
    <div class="timeline-item">
      <div class="timeline-line-wrap"><div class="timeline-dot" style="background:var(--border)"></div></div>
      <div class="timeline-content">
        <div class="timeline-time">Pending</div>
        <div class="timeline-title">Allocation Decision</div>
        <div class="timeline-desc">Unit allocation pending eligibility approval</div>
      </div>
    </div>
  </div>`;
}

function renderCitizenApply(c) {
  c.innerHTML = `
    ${pageHeader('Apply for Housing', 'Submit a new housing program application')}
    <div class="steps">
      <div class="step done"><div class="step-num">✓</div><div class="step-lbl">Profile</div></div>
      <div class="step active"><div class="step-num">2</div><div class="step-lbl">Program</div></div>
      <div class="step"><div class="step-num">3</div><div class="step-lbl">Review</div></div>
      <div class="step"><div class="step-num">4</div><div class="step-lbl">Submit</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Application Details</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="form-group">
            <label class="form-label">Housing Program</label>
            <select class="form-select" id="prog-select">
              <option>Pradhan Mantri Awas Yojana</option>
              <option>Rajiv Awas Yojana</option>
              <option>Urban Shelter Scheme</option>
              <option>Affordable Housing Mission</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Preferred Unit Type</label>
            <select class="form-select">
              <option>Apartment</option>
              <option>Shelter</option>
              <option>Any Available</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Required Capacity</label>
            <select class="form-select">
              <option>1–2 persons</option>
              <option>3–4 persons</option>
              <option>5+ persons</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Preferred Location</label>
            <input class="form-input" type="text" placeholder="e.g., Sector 12, Delhi" />
          </div>
          <div class="form-group">
            <label class="form-label">Annual Income (₹)</label>
            <input class="form-input" type="number" placeholder="e.g., 180000" />
          </div>
          <div class="form-group">
            <label class="form-label">Additional Notes</label>
            <textarea class="form-textarea" placeholder="Any special requirements..."></textarea>
          </div>
          <div class="flex gap-2 mt-2">
            <button class="btn btn-ghost" onclick="navigateTo('citizen-dashboard')">Cancel</button>
            <button class="btn btn-primary" onclick="submitApplication()">Submit Application →</button>
          </div>
        </div>
      </div>
      <div>
        <div class="card mb-3">
          <div class="card-title">Eligibility Criteria</div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--text2)">
            <div>✅ Annual income below ₹3 LPA</div>
            <div>✅ No existing government housing</div>
            <div>✅ Valid Aadhaar / ID proof</div>
            <div>✅ Residence proof in target city</div>
            <div>⚠️ Priority for families with children</div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Required Documents</div>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:13px">
            <div class="flex items-center gap-2"><span class="badge badge-green">✓</span> Aadhaar Card</div>
            <div class="flex items-center gap-2"><span class="badge badge-green">✓</span> Residence Proof</div>
            <div class="flex items-center gap-2"><span class="badge badge-amber">!</span> Income Certificate</div>
            <div class="flex items-center gap-2"><span class="badge badge-red">✗</span> Bank Statement</div>
          </div>
          <button class="btn btn-ghost w-full mt-3 btn-sm" onclick="navigateTo('citizen-docs')">Upload Missing Docs →</button>
        </div>
      </div>
    </div>`;
}

function submitApplication() {
  showToast('Application APP-0042 submitted successfully!', 'success');
  navigateTo('citizen-track');
}

function renderCitizenDocs(c) {
  c.innerHTML = `
    ${pageHeader('Upload Documents', 'Submit identity and residence verification documents')}
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Upload New Document</div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <div class="form-group">
            <label class="form-label">Document Type</label>
            <select class="form-select">
              <option>ID Proof (Aadhaar)</option>
              <option>Residence Proof</option>
              <option>Income Certificate</option>
              <option>Bank Statement</option>
              <option>Birth Certificate</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">File URI / Upload</label>
            <input class="form-input" type="text" placeholder="https://docs.housingaid.gov/..." />
          </div>
          <div style="border:2px dashed var(--border2);border-radius:var(--radius2);padding:32px;text-align:center;color:var(--text3);cursor:pointer;transition:border-color .18s" onmouseover="this.style.borderColor='var(--amber)'" onmouseout="this.style.borderColor='var(--border2)'">
            <div style="font-size:28px;margin-bottom:8px">📎</div>
            <div style="font-size:13px;font-weight:600;color:var(--text2)">Drag & Drop or Click to Upload</div>
            <div style="font-size:11px;margin-top:4px">PDF, JPG, PNG — Max 5MB</div>
          </div>
          <button class="btn btn-primary" onclick="showToast('Document uploaded for verification','success')">Upload Document</button>
        </div>
      </div>
      <div class="card">
        <div class="card-title">My Documents</div>
        ${tableCard('', ['Doc Type','Uploaded','Status',''],
          [
            {type:'ID Proof',date:'2025-03-01',status:'APPROVED'},
            {type:'Residence',date:'2025-03-05',status:'APPROVED'},
            {type:'Income Cert',date:'2025-03-08',status:'PENDING'},
          ].map(d=>`<tr>
            <td><strong>${d.type}</strong></td>
            <td class="td-mono">${d.date}</td>
            <td>${statusBadge(d.status)}</td>
            <td><button class="btn btn-ghost btn-sm">View</button></td>
          </tr>`).join('')
        )}
      </div>
    </div>`;
}

function renderCitizenTrack(c) {
  const apps = MOCK.applications.filter((a,i)=>i<2);
  c.innerHTML = `
    ${pageHeader('Track Application', 'Monitor your housing application status in real-time')}
    <div class="search-bar mb-4">
      <span>🔍</span>
      <input type="text" placeholder="Search by Application ID..." />
    </div>
    ${tableCard('My Applications',
      ['App ID','Program','Submitted','Status','Action'],
      apps.map(a=>`<tr>
        <td class="td-mono">${a.id}</td>
        <td>${a.program}</td>
        <td class="td-mono">${a.date}</td>
        <td>${statusBadge(a.status)}</td>
        <td><button class="btn btn-ghost btn-sm" onclick="openAppDetailModal('${a.id}')">Details</button></td>
      </tr>`).join('')
    )}`;
}