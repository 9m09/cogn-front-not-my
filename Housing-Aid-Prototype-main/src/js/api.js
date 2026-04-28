function initApp() {
  document.getElementById('home-page').classList.add('hidden');
  document.getElementById('app-layout').classList.remove('hidden');
  buildSidebar();
  const defaultPage = ROLE_MENUS[STATE.user.role][0].page;
  navigateTo(defaultPage);
}

function buildSidebar() {
  const role = STATE.user.role;
  document.getElementById('sidebar-role-badge').textContent = role.replace('_',' ');
  document.getElementById('sidebar-uname').textContent = STATE.user.name;
  document.getElementById('sidebar-urole').textContent = role;
  document.getElementById('sidebar-avatar').textContent = STATE.user.name[0];

  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';
  const items = ROLE_MENUS[role] || [];
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'sidebar-item';
    el.dataset.page = item.page;
    el.innerHTML = `<span class="sidebar-item-icon">${item.icon}</span><span>${item.label}</span>`;
    el.addEventListener('click', () => navigateTo(item.page));
    nav.appendChild(el);
  });
}

function navigateTo(page) {
  STATE.currentPage = page;
  // Update sidebar active
  document.querySelectorAll('.sidebar-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  // Update topbar
  const menuItem = Object.values(ROLE_MENUS).flat().find(m => m.page === page);
  if (menuItem) {
    document.getElementById('topbar-title').textContent = menuItem.label;
    document.getElementById('topbar-breadcrumb').textContent = 'HousingAid / ' + menuItem.label;
  }
  renderPage(page);
}

const API = {
  BASE_URL: 'https://api.housingaid.gov/v1',

  async request(method, path, body=null) {
    try {
      const opts = {
        method, headers: { 'Content-Type':'application/json', Authorization: `Bearer ${STATE.token}` }
      };
      if (body) opts.body = JSON.stringify(body);
      const res = await fetch(API.BASE_URL + path, opts);
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch(e) {
      // Silently fall back to mock data in demo mode
      return null;
    }
  },

  // Auth
  login: (email,pw) => API.request('POST','/auth/login',{email,password:pw}),
  register: (data) => API.request('POST','/auth/register',data),

  // Citizens
  getCitizens: () => API.request('GET','/citizens'),
  getCitizen: (id) => API.request('GET',`/citizens/${id}`),

  // Applications
  getApplications: () => API.request('GET','/applications'),
  submitApplication: (data) => API.request('POST','/applications',data),
  updateApplication: (id,data) => API.request('PUT',`/applications/${id}`,data),

  // Documents
  uploadDocument: (data) => API.request('POST','/documents',data),

  // Eligibility
  submitEligibility: (data) => API.request('POST','/eligibility-checks',data),

  // Units
  getUnits: () => API.request('GET','/units'),
  addUnit: (data) => API.request('POST','/units',data),

  // Allocations
  getAllocations: () => API.request('GET','/allocations'),
  createAllocation: (data) => API.request('POST','/allocations',data),

  // Projects
  getProjects: () => API.request('GET','/projects'),
  createProject: (data) => API.request('POST','/projects',data),

  // Resources
  getResources: () => API.request('GET','/resources'),

  // Compliance
  getCompliance: () => API.request('GET','/compliance'),
  submitCompliance: (data) => API.request('POST','/compliance',data),

  // Audits
  getAudits: () => API.request('GET','/audits'),
  createAudit: (data) => API.request('POST','/audits',data),

  // Reports
  getReports: () => API.request('GET','/reports'),
  generateReport: (data) => API.request('POST','/reports',data),

  // Notifications
  getNotifications: () => API.request('GET','/notifications'),
  markRead: (id) => API.request('PUT',`/notifications/${id}`,{status:'READ'}),

  // Users (Admin)
  getUsers: () => API.request('GET','/users'),
  createUser: (data) => API.request('POST','/users',data),
  updateUser: (id,data) => API.request('PUT',`/users/${id}`,data),

  // Audit Logs
  getLogs: () => API.request('GET','/audit-logs'),
};

function showToast(msg, type='info') {
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => { el.style.opacity='0'; el.style.transition='opacity .3s'; setTimeout(()=>el.remove(),300); }, 3000);
}