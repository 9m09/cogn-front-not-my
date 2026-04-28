function renderPage(page) {
  const content = document.getElementById('page-content');
  content.innerHTML = '';
  content.classList.remove('page-enter');
  void content.offsetWidth;
  content.classList.add('page-enter');

  const renders = {
    // CITIZEN
    'citizen-dashboard':   renderCitizenDashboard,
    'citizen-apply':       renderCitizenApply,
    'citizen-docs':        renderCitizenDocs,
    'citizen-track':       renderCitizenTrack,
    // OFFICER
    'officer-dashboard':   renderOfficerDashboard,
    'officer-applications':renderOfficerApplications,
    'officer-eligibility': renderOfficerEligibility,
    'officer-units':       renderOfficerUnits,
    // MANAGER
    'manager-dashboard':   renderManagerDashboard,
    'manager-projects':    renderManagerProjects,
    'manager-resources':   renderManagerResources,
    'manager-units':       renderManagerUnits,
    'manager-reports':     renderManagerReports,
    // ALLOCATION
    'allocation-dashboard':renderAllocationDashboard,
    'allocation-allocate': renderAllocationAllocate,
    'allocation-table':    renderAllocationTable,
    // COMPLIANCE
    'compliance-dashboard':renderComplianceDashboard,
    'compliance-records':  renderComplianceRecords,
    'compliance-audits':   renderComplianceAudits,
    'compliance-new-audit':renderComplianceNewAudit,
    // AUDITOR
    'auditor-dashboard':   renderAuditorDashboard,
    'auditor-reports':     renderAuditorReports,
    'auditor-review':      renderAuditorReview,
    // ADMIN
    'admin-dashboard':     renderAdminDashboard,
    'admin-users':         renderAdminUsers,
    'admin-workflows':     renderAdminWorkflows,
    'admin-logs':          renderAdminLogs,
    'admin-reports':       renderAdminReports,
    // SHARED
    'notifications':       renderNotifications,
  };

  if (renders[page]) renders[page](content);
  else content.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🚧</div><div class="empty-state-text">Page coming soon</div></div>`;
}