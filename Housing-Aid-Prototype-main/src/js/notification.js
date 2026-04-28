function renderNotifications(c) {
  c.innerHTML = `
    ${pageHeader('Notifications', 'All system alerts and updates',
      `<button class="btn btn-ghost btn-sm" onclick="markAllRead()">Mark All Read</button>`
    )}
    <div style="display:flex;flex-direction:column;gap:10px;max-width:640px">
      ${STATE.notifications.map((n,i)=>`
        <div class="card" style="${n.read?'opacity:.6':''}border-left:3px solid ${n.read?'var(--border)':'var(--amber)'}">
          <div class="flex items-center mb-1">
            <strong style="font-size:13px">${n.title}</strong>
            <span class="ml-auto badge badge-grey" style="font-size:9px">${n.cat}</span>
          </div>
          <div style="font-size:13px;color:var(--text2)">${n.msg}</div>
          <div style="font-size:11px;color:var(--text3);font-family:var(--font-mono);margin-top:6px">${n.time}</div>
        </div>`).join('')}
    </div>`;
}

function toggleNotifPanel() {
  const panel = document.getElementById('notif-panel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) renderNotifList();
}

function renderNotifList() {
  const list = document.getElementById('notif-list');
  list.innerHTML = STATE.notifications.map(n => `
    <div class="notif-item">
      <div class="notif-item-title">${n.title} ${n.read?'':'<span class="badge badge-amber" style="font-size:9px">NEW</span>'}</div>
      <div class="notif-item-msg">${n.msg}</div>
      <div class="notif-item-time">${n.time}</div>
    </div>`).join('');
}

function markAllRead() {
  STATE.notifications.forEach(n => n.read = true);
  document.querySelector('.notif-dot').style.display = 'none';
  showToast('All notifications marked as read', 'info');
  const panel = document.getElementById('notif-panel');
  if (!panel.classList.contains('hidden')) renderNotifList();
}

document.addEventListener('click', (e) => {
  const panel = document.getElementById('notif-panel');
  const btn = document.getElementById('notif-btn');
  if (panel && !panel.classList.contains('hidden') && !panel.contains(e.target) && !btn.contains(e.target)) {
    panel.classList.add('hidden');
  }
});