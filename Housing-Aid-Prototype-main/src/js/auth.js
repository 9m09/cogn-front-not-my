function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t,i) => {
    t.classList.toggle('active', (i===0 && tab==='login') || (i===1 && tab==='register'));
  });
  document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
  document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
}

function handleLogin() {
  const email = document.getElementById('login-email').value || 'user@gov.in';
  const role  = document.getElementById('demo-role').value;
  const nameMap = {
    CITIZEN:'Snehalatha', OFFICER:'Sharmila', MANAGER:'Pawan',
    ALLOCATION:'Logesh', COMPLIANCE:'Mayank', AUDITOR:'Sohaib', ADMIN:'Srikaviya'
  };
  STATE.user = { name: nameMap[role] || 'User', role, email };
  STATE.token = 'demo-jwt-token-' + role.toLowerCase();
  STATE.notifications = [...MOCK.notifications];
  showToast('Welcome back, ' + STATE.user.name.split(' ')[0] + '!', 'success');
  initApp();
}

function handleRegister() {
  const fname = document.getElementById('reg-fname').value;
  const lname = document.getElementById('reg-lname').value;
  if (!fname || !lname) { showToast('Please fill all fields', 'error'); return; }
  showToast('Account created! Please sign in.', 'success');
  switchAuthTab('login');
}

function handleLogout() {
  STATE.user = null; STATE.token = null;
  document.getElementById('home-page').classList.remove('hidden');
  document.getElementById('app-layout').classList.add('hidden');
  showToast('Signed out successfully', 'info');
}