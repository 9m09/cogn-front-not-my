const STATE = {
  user: null,
  token: null,
  currentPage: null,
  notifications: [],
};

const ROLE_MENUS = {
  CITIZEN: [
    { icon:'📊', label:'Dashboard', page:'citizen-dashboard' },
    { icon:'📄', label:'Apply for Housing', page:'citizen-apply' },
    { icon:'📁', label:'Upload Documents', page:'citizen-docs' },
    { icon:'🔍', label:'Track Application', page:'citizen-track' },
    { icon:'🔔', label:'Notifications', page:'notifications' },
  ],
  OFFICER: [
    { icon:'📊', label:'Dashboard', page:'officer-dashboard' },
    { icon:'📋', label:'Applications', page:'officer-applications' },
    { icon:'✅', label:'Eligibility Check', page:'officer-eligibility' },
    { icon:'🏠', label:'Housing Units', page:'officer-units' },
    { icon:'🔔', label:'Notifications', page:'notifications' },
  ],
  MANAGER: [
    { icon:'📊', label:'Dashboard', page:'manager-dashboard' },
    { icon:'🏗', label:'Projects', page:'manager-projects' },
    { icon:'📦', label:'Resources', page:'manager-resources' },
    { icon:'🏢', label:'Units Inventory', page:'manager-units' },
    { icon:'📈', label:'Reports', page:'manager-reports' },
  ],
  ALLOCATION: [
    { icon:'📊', label:'Dashboard', page:'allocation-dashboard' },
    { icon:'🏠', label:'Allocate Housing', page:'allocation-allocate' },
    { icon:'📋', label:'Allocations Table', page:'allocation-table' },
    { icon:'🔔', label:'Notifications', page:'notifications' },
  ],
  COMPLIANCE: [
    { icon:'📊', label:'Dashboard', page:'compliance-dashboard' },
    { icon:'📋', label:'Compliance Records', page:'compliance-records' },
    { icon:'🔍', label:'Audits', page:'compliance-audits' },
    { icon:'📝', label:'New Audit', page:'compliance-new-audit' },
  ],
  AUDITOR: [
    { icon:'📊', label:'Dashboard', page:'auditor-dashboard' },
    { icon:'📊', label:'Reports', page:'auditor-reports' },
    { icon:'🔍', label:'Program Review', page:'auditor-review' },
  ],
  ADMIN: [
    { icon:'📊', label:'Dashboard', page:'admin-dashboard' },
    { icon:'👥', label:'User Management', page:'admin-users' },
    { icon:'⚙️', label:'Workflows', page:'admin-workflows' },
    { icon:'📋', label:'Audit Logs', page:'admin-logs' },
    { icon:'📈', label:'Reports', page:'admin-reports' },
    { icon:'🔔', label:'Notifications', page:'notifications' },
  ],
};