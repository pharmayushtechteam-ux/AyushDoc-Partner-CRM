document.addEventListener('DOMContentLoaded', () => {
  // ---- INITIAL DEFAULT DATA ----
  const defaultPartners = [
    { id: 100, initials: 'S', color: 'avatar-blue', name: 'sheetha', type: 'Doctors', specialty: 'Siddha', city: 'Kacharcode', phone: '+91 98470 55112', status: 'New Lead', badge: 'badge-newlead', followup: 'Today, 5:00 PM' },
    { id: 1, initials: 'RP', color: 'avatar-blue', name: 'Dr. Remya Prabha', type: 'Doctors', specialty: 'Ayurveda', city: 'Trivandrum', phone: '+91 98470 11223', status: 'Interested', badge: 'badge-interested', followup: 'Today, 11:00 AM' },
    { id: 2, initials: 'SC', color: 'avatar-green', name: 'Sanjeevani Ayurveda Clinic', type: 'Clinics', specialty: 'Panchakarma & Kayachikitsa', city: 'Kochi', phone: '+91 98461 44550', status: 'Contacted', badge: 'badge-contacted', followup: 'Today, 3:00 PM' },
    { id: 3, initials: 'WH', color: 'avatar-purple', name: 'Wellness Hospital', type: 'Hospitals', specialty: 'Multi-Specialty AYUSH', city: 'Kozhikode', phone: '+91 94472 88991', status: 'Meeting', badge: 'badge-meeting', followup: 'Tomorrow, 10:00 AM' },
    { id: 4, initials: 'DS', color: 'avatar-orange', name: 'Dr. Suresh Kumar', type: 'Doctors', specialty: 'Homeopathy', city: 'Kollam', phone: '+91 94460 77321', status: 'New Lead', badge: 'badge-newlead', followup: 'Nov 5, 2:00 PM' },
    { id: 5, initials: 'AM', color: 'avatar-blue', name: 'Dr. Anjali Menon', type: 'Doctors', specialty: 'Siddha Medicine', city: 'Thrissur', phone: '+91 98951 66210', status: 'Onboarded', badge: 'badge-completed', followup: 'Completed' },
    { id: 6, initials: 'KV', color: 'avatar-green', name: 'Kottakkal Vaidya Clinic', type: 'Clinics', specialty: 'Ayurveda Therapy', city: 'Malappuram', phone: '+91 97450 22334', status: 'Interested', badge: 'badge-interested', followup: 'Nov 6, 11:30 AM' },
    { id: 7, initials: 'AH', color: 'avatar-purple', name: 'Arya Holistic Hospital', type: 'Hospitals', specialty: 'Ayurveda & Naturopathy', city: 'Palakkad', phone: '+91 94952 99110', status: 'Onboarded', badge: 'badge-completed', followup: 'Completed' },
    { id: 8, initials: 'VN', color: 'avatar-orange', name: 'Dr. Vivek Nair', type: 'Doctors', specialty: 'Yoga & Naturopathy', city: 'Kottayam', phone: '+91 96331 55442', status: 'Contacted', badge: 'badge-contacted', followup: 'Nov 7, 4:00 PM' },
    { id: 9, initials: 'MK', color: 'avatar-blue', name: 'Dr. Meera Krishnan', type: 'Doctors', specialty: 'Ayurveda Prasuti', city: 'Alappuzha', phone: '+91 98472 33901', status: 'Interested', badge: 'badge-interested', followup: 'Nov 8, 10:30 AM' },
    { id: 10, initials: 'PC', color: 'avatar-green', name: 'Prana Siddha & Varma Clinic', type: 'Clinics', specialty: 'Siddha & Varma', city: 'Kannur', phone: '+91 94478 12098', status: 'New Lead', badge: 'badge-newlead', followup: 'Nov 8, 2:15 PM' },
    { id: 11, initials: 'MH', color: 'avatar-purple', name: 'Malabar Ayur Hospital', type: 'Hospitals', specialty: 'Panchakarma Hospital', city: 'Wayanad', phone: '+91 99460 77812', status: 'Meeting', badge: 'badge-meeting', followup: 'Nov 9, 11:00 AM' },
    { id: 12, initials: 'RG', color: 'avatar-orange', name: 'Dr. Rajesh Gopinath', type: 'Doctors', specialty: 'Homeopathy', city: 'Pathanamthitta', phone: '+91 94465 89012', status: 'Onboarded', badge: 'badge-completed', followup: 'Completed' },
    { id: 13, initials: 'NC', color: 'avatar-green', name: 'Nirmala Unani Care Clinic', type: 'Clinics', specialty: 'Unani Medicine', city: 'Kasaragod', phone: '+91 97461 45090', status: 'Contacted', badge: 'badge-contacted', followup: 'Nov 10, 3:30 PM' },
    { id: 14, initials: 'TH', color: 'avatar-purple', name: 'Trivandrum Heritage Hospital', type: 'Hospitals', specialty: 'Integrated AYUSH', city: 'Trivandrum', phone: '+91 98471 60900', status: 'Interested', badge: 'badge-interested', followup: 'Nov 11, 12:00 PM' },
    { id: 15, initials: 'LP', color: 'avatar-blue', name: 'Dr. Lakshmi Pillai', type: 'Doctors', specialty: 'Ayurveda Kayachikitsa', city: 'Kochi', phone: '+91 98950 11447', status: 'Meeting', badge: 'badge-meeting', followup: 'Nov 12, 9:30 AM' }
  ];

  const defaultCampaigns = [
    { title: 'Doctor Onboarding Invitation', segment: 'Doctors', date: 'Oct 28, 2026', status: 'Completed', sent: 2450, delivered: 2210, read: 1735, replied: 318 },
    { title: 'Clinic Partnership Outreach', segment: 'Clinics', date: 'Oct 20, 2026', status: 'Completed', sent: 1280, delivered: 1138, read: 876, replied: 142 },
    { title: 'Hospital Collaboration Drive', segment: 'Hospitals', date: 'Oct 15, 2026', status: 'Completed', sent: 620, delivered: 588, read: 436, replied: 76 },
    { title: 'Kerala Ayurveda Summit Invite', segment: 'Doctors', date: 'Oct 10, 2026', status: 'Completed', sent: 1890, delivered: 1740, read: 1320, replied: 245 },
    { title: 'Digital Prescription Webinar', segment: 'Doctors', date: 'Oct 02, 2026', status: 'Completed', sent: 1540, delivered: 1420, read: 1105, replied: 198 },
    { title: 'Panchakarma Center Tie-up Drive', segment: 'Clinics', date: 'Sep 25, 2026', status: 'Completed', sent: 840, delivered: 790, read: 612, replied: 94 },
    { title: 'Insurance & Tele-Ayush Integration', segment: 'Hospitals', date: 'Sep 18, 2026', status: 'Completed', sent: 480, delivered: 452, read: 360, replied: 61 },
    { title: 'Homeopathy Practitioners Meet', segment: 'Doctors', date: 'Sep 11, 2026', status: 'Completed', sent: 1120, delivered: 1045, read: 810, replied: 134 }
  ];

  const defaultTeam = [
    { initials: 'AD', color: 'avatar-blue', name: 'Admin (You)', role: 'Super Admin', email: 'admin@ayushdoc.in', region: 'All Kerala & India', active: 'Online' },
    { initials: 'RK', color: 'avatar-green', name: 'Rahul Krishnan', role: 'Onboarding Lead', email: 'rahul@ayushdoc.in', region: 'Central Zone (Kochi / Thrissur)', active: 'Online' },
    { initials: 'SN', color: 'avatar-purple', name: 'Sneha Nair', role: 'Senior Tele-caller', email: 'sneha@ayushdoc.in', region: 'South Zone (Trivandrum / Kollam)', active: 'In a Call' },
    { initials: 'AM', color: 'avatar-orange', name: 'Arjun Menon', role: 'Field Partnership Exec', email: 'arjun@ayushdoc.in', region: 'North Zone (Kozhikode / Kannur)', active: 'Online' },
    { initials: 'DV', color: 'avatar-blue', name: 'Divya Varma', role: 'WhatsApp Campaign Specialist', email: 'divya@ayushdoc.in', region: 'Kochi HQ', active: 'Online' },
    { initials: 'KP', color: 'avatar-green', name: 'Kiran Panicker', role: 'Hospital Relations Manager', email: 'kiran@ayushdoc.in', region: 'Kottayam / Alappuzha', active: 'Online' },
    { initials: 'NR', color: 'avatar-purple', name: 'Neha Raj', role: 'Tele-calling Executive', email: 'neha@ayushdoc.in', region: 'Malappuram / Palakkad', active: 'In a Call' },
    { initials: 'VS', color: 'avatar-orange', name: 'Vishnu S', role: 'Support & Verification Exec', email: 'vishnu@ayushdoc.in', region: 'Trivandrum', active: 'Online' }
  ];

  // ---- LEAD STATUS & SETTLEMENT HELPERS ----
  const LEAD_STATUSES = ['New Lead', 'Contacted', 'Interested', 'Meeting', 'Onboarded', 'Lost'];

  const STATUS_BADGE_MAP = {
    'New Lead': 'badge-newlead',
    'Contacted': 'badge-contacted',
    'Interested': 'badge-interested',
    'Meeting': 'badge-meeting',
    'Onboarded': 'badge-completed',
    'Lost': 'badge-lost'
  };

  const STATUS_SELECT_CLASS = {
    'New Lead': 'st-new',
    'Contacted': 'st-contacted',
    'Interested': 'st-interested',
    'Meeting': 'st-meeting',
    'Onboarded': 'st-onboarded',
    'Lost': 'st-lost'
  };

  const escHtml = (v) => String(v ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const fetchJson = async (url, opts = {}) => {
    const token = localStorage.getItem('ayush_crm_token') || sessionStorage.getItem('ayush_crm_token') || '';
    const authHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
        ...(opts.headers || {})
      },
      ...opts
    });
    let data = {};
    try { data = await res.json(); } catch (_) { data = {}; }
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  };

  function formatINR(val) {
    const num = Number(val) || 0;
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function computeSettlementMetrics(s) {
    const dealValue = Math.max(0, Number(s?.dealValue) || 0);
    const commissionPct = Math.max(0, Math.min(100, Number(s?.commissionPct ?? 10)));
    const commissionAmount = Math.round((dealValue * commissionPct) / 100);
    const paidAmount = Math.max(0, Math.min(dealValue, Number(s?.paidAmount) || 0));
    const pendingAmount = Math.max(0, dealValue - paidAmount);
    let settlementStatus = 'Unsettled';
    if (dealValue > 0 && pendingAmount === 0) settlementStatus = 'Settled';
    else if (paidAmount > 0 && pendingAmount > 0) settlementStatus = 'Partial';
    const settledPct = dealValue > 0 ? Math.round((paidAmount / dealValue) * 100) : 0;
    return { dealValue, commissionPct, commissionAmount, paidAmount, pendingAmount, settlementStatus, settledPct };
  }

  function cleanPhoneString(raw) {
    let s = String(raw || '').trim();
    const m = s.match(/^=\s*"([^"]+)"$/) || s.match(/^=\s*'([^']+)'$/);
    if (m) s = m[1].trim();
    return s.replace(/^["'=]+|["']+$/g, '').trim();
  }

  function normalizePartner(p, idx = 0) {
    const sources = ['WhatsApp Campaign', 'Website', 'CSV Upload', 'Field Referral', 'Manual Entry'];
    const owners = ['Rahul Krishnan', 'Sneha Nair', 'Arjun Menon', 'Kiran Panicker', 'Neha Raj'];
    const baseDates = [
      '2026-11-24', '2026-11-22', '2026-11-20', '2026-11-18', '2026-11-15',
      '2026-11-12', '2026-11-10', '2026-11-08', '2026-11-06', '2026-11-04',
      '2026-11-02', '2026-10-30', '2026-10-27', '2026-10-24', '2026-10-20', '2026-10-16'
    ];
    const defaultDeal = p.type === 'Hospitals' ? 120000 : p.type === 'Clinics' ? 55000 : 25000;
    const defaultPaid = p.status === 'Onboarded'
      ? defaultDeal
      : p.status === 'Meeting'
        ? Math.round(defaultDeal * 0.5)
        : p.status === 'Interested'
          ? Math.round(defaultDeal * 0.25)
          : 0;

    const existingSettlement = p.settlement || {};
    const dealValue = existingSettlement.dealValue !== undefined ? Number(existingSettlement.dealValue) : defaultDeal;
    const paidAmount = existingSettlement.paidAmount !== undefined ? Number(existingSettlement.paidAmount) : defaultPaid;
    const commissionPct = existingSettlement.commissionPct !== undefined ? Number(existingSettlement.commissionPct) : 12;
    const createdDate = p.createdDate || baseDates[idx % baseDates.length];
    const defaultTx = paidAmount > 0 && !existingSettlement.transactions
      ? [{
          id: `TX-${p.id || idx}-1`,
          date: createdDate,
          amount: paidAmount,
          mode: p.status === 'Onboarded' ? 'NEFT/RTGS' : 'UPI',
          utr: `AYU${String(261100 + (idx * 37)).slice(-6)}`,
          note: paidAmount >= dealValue ? 'Full onboarding settlement received' : 'Initial advance settlement'
        }]
      : (existingSettlement.transactions || []);

    const metrics = computeSettlementMetrics({ dealValue, commissionPct, paidAmount });
    const status = LEAD_STATUSES.includes(p.status) ? p.status : 'New Lead';

    return {
      ...p,
      email: p.email || '',
      phone: cleanPhoneString(p.phone || ''),
      status,
      badge: STATUS_BADGE_MAP[status] || 'badge-newlead',
      leadSource: p.leadSource || sources[idx % sources.length],
      assignedTo: p.assignedTo || owners[idx % owners.length],
      createdDate,
      statusHistory: Array.isArray(p.statusHistory) && p.statusHistory.length > 0
        ? p.statusHistory
        : [{ status, date: createdDate, note: 'Lead recorded in AyushDoc+ CRM' }],
      settlement: {
        ...metrics,
        reportStatus: existingSettlement.reportStatus || (metrics.settlementStatus === 'Settled' ? 'Submitted' : 'Pending'),
        paymentMode: existingSettlement.paymentMode || (defaultTx[0]?.mode || ''),
        utrNumber: existingSettlement.utrNumber || (defaultTx[0]?.utr || ''),
        settledDate: existingSettlement.settledDate || (metrics.settlementStatus === 'Settled' ? createdDate : ''),
        notes: existingSettlement.notes || '',
        transactions: defaultTx
      }
    };
  }

  function deduplicatePartners(list) {
    const seen = new Set();
    const out = [];
    for (const p of list) {
      const nameKey = (p.name || '').trim().toLowerCase();
      const cityKey = (p.city || '').trim().toLowerCase();
      const phoneKey = (p.phone || '').replace(/[^0-9]/g, '');
      const keyByNameCity = `${nameKey}|${cityKey}`;
      const keyByNamePhone = phoneKey.length >= 7 ? `${nameKey}|${phoneKey}` : '';
      if (seen.has(keyByNameCity) || (keyByNamePhone && seen.has(keyByNamePhone))) {
        continue;
      }
      seen.add(keyByNameCity);
      if (keyByNamePhone) seen.add(keyByNamePhone);
      out.push(p);
    }
    return out;
  }

  // Leads & campaigns are strictly server-scoped per authenticated user in SQLite (/api/crm/leads)
  try {
    localStorage.removeItem('ayush_crm_partners');
    localStorage.removeItem('ayush_crm_campaigns');
  } catch (_) {}

  const state = {
    currentView: 'dashboard',
    isAdmin: false,
    currentUser: null,
    salespeople: [],
    leadsLoaded: false,
    uploadAssignUserId: '',
    counts: {
      total: 0,
      doctors: 0,
      clinics: 0,
      hospitals: 0
    },
    pagination: {
      dashFollowupsPage: 1,
      dashFollowupsSize: 4,
      dashCampaignsPage: 1,
      dashCampaignsSize: 3,
      partnersPage: 1,
      partnersPageSize: 5,
      leadsPage: 1,
      leadsPageSize: 10,
      followupsPage: 1,
      followupsPageSize: 5,
      campaignsPage: 1,
      campaignsPageSize: 5,
      teamPage: 1,
      teamPageSize: 5,
      settlementsPage: 1,
      settlementsPageSize: 8,
      reportsPage: 1,
      reportsPageSize: 8,
      uploadPreviewPage: 1,
      uploadPreviewPageSize: 5,
      uploadHistoryPage: 1,
      uploadHistoryPageSize: 5
    },
    leadsFilter: {
      status: 'All',
      category: 'All',
      settlement: 'All',
      assignee: 'All',
      sortBy: 'default',
      search: '',
      onlyLatestBatch: false
    },
    settlementFilter: {
      status: 'All',
      search: ''
    },
    reportFilter: {
      status: 'All',
      category: 'All',
      settlement: 'All',
      source: 'All',
      fromDate: '',
      toDate: ''
    },
    pendingUploadRows: [],
    pendingUploadFileName: '',
    lastUploadedBatch: null,
    pasteCsvText: '',
    partners: [],
    campaigns: [],
    uploadHistory: [],
    team: defaultTeam,
    automations: [
      { id: 1, title: 'Instant WhatsApp Welcome on New Lead', desc: 'Automatically send an official WABA brochure & onboarding link when a new Doctor/Clinic lead is added.', enabled: true },
      { id: 2, title: 'Follow-up Reminder (1 Hour Before)', desc: 'Send automated WhatsApp + CRM reminder to assigned tele-caller and partner 60 mins prior to scheduled meeting.', enabled: true },
      { id: 3, title: 'Auto-Tag Interested Replies', desc: 'Move partner stage to "Interested" automatically when they reply "YES" or click the CTA button on WhatsApp.', enabled: true },
      { id: 4, title: 'Weekly Digest Report to Admin', desc: 'Send weekly partner onboarding funnel summary every Monday at 9:00 AM.', enabled: false }
    ]
  };

  function persistState() {
    // Leads & campaigns persist authoritatively in SQLite per user
  }

  async function syncPartnerToServer(partner, extraPayload = {}) {
    if (!partner || !partner.id) return;
    try {
      await fetchJson(`/api/crm/leads/${partner.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          name: partner.name,
          email: partner.email || '',
          type: partner.type,
          specialty: partner.specialty,
          city: partner.city,
          phone: partner.phone,
          status: partner.status,
          followup: partner.followup,
          notes: partner.notes || '',
          settlement: partner.settlement,
          statusHistory: partner.statusHistory || [],
          ...extraPayload
        })
      });
    } catch (err) {
      console.warn('Could not sync lead to server:', err.message);
    }
  }

  const VIEW_TO_PERM_MODULE = {
    'dashboard': 'dashboard',
    'partners-all': 'partners',
    'doctors': 'doctors',
    'clinics': 'clinics',
    'hospitals': 'hospitals',
    'leads': 'leads',
    'leads-upload': 'leads_upload',
    'settlements': 'settlements',
    'leads-reports': 'leads_reports',
    'followups': 'followups',
    'campaigns': 'campaigns',
    'reports': 'campaign_reports',
    'automation': 'automation',
    'user-management': 'user_management',
    'team': 'team_roles',
    'settings': 'settings',
  };

  const VIEW_FALLBACK_ORDER = [
    'dashboard',
    'leads',
    'settlements',
    'leads-reports',
    'followups',
    'partners-all',
    'doctors',
    'clinics',
    'hospitals',
    'campaigns',
    'reports',
    'leads-upload',
    'automation',
    'user-management',
    'team',
    'settings',
  ];

  function getAuthPermissionsSnapshot() {
    const umAuth = window.AyushUserManagement?.getAuthState?.();
    if (umAuth && umAuth.authenticated && umAuth.user) {
      return { authenticated: true, user: umAuth.user, permissions: umAuth.permissions || {} };
    }
    if (state.authAuthenticated && state.authUser) {
      return { authenticated: true, user: state.authUser, permissions: state.authPermissions || {} };
    }
    return { authenticated: false, user: null, permissions: {} };
  }

  function canAccessView(viewKey, { allowOwnProfile = false } = {}) {
    if (!viewKey || viewKey === 'login' || viewKey === 'signout') return true;
    const auth = getAuthPermissionsSnapshot();
    if (!auth.authenticated || !auth.user) return true;
    if (auth.user.role_slug === 'super_admin') return true;
    if (viewKey === 'user-management' && allowOwnProfile) {
      const h = (window.location.hash || '').toLowerCase();
      if (h.startsWith('#activate') || h.startsWith('#reset-password')) return true;
      if (window.AyushUserManagement?.getActiveTab?.() === 'profile') return true;
    }
    const perms = auth.permissions || {};
    if (viewKey === 'leads-upload' && auth.user.role_slug !== 'admin') {
      return false;
    }
    if (viewKey === 'partners-all') {
      return Boolean(perms.partners?.view || perms.doctors?.view || perms.clinics?.view || perms.hospitals?.view);
    }
    const mod = VIEW_TO_PERM_MODULE[viewKey];
    if (!mod) return true;
    return Boolean(perms[mod]?.view);
  }

  function getFirstAllowedView() {
    for (const v of VIEW_FALLBACK_ORDER) {
      if (canAccessView(v)) return v;
    }
    return 'login';
  }

  function syncSidebarPermissions() {
    const auth = getAuthPermissionsSnapshot();
    const enforce = Boolean(auth.authenticated && auth.user);

    document.querySelectorAll('.sidebar-nav [data-view]').forEach(el => {
      const v = el.getAttribute('data-view');
      if (!v || v === 'login' || v === 'signout') {
        el.style.display = '';
        return;
      }
      if (v === 'partners-all') return; // Handled below with its nav-group
      el.style.display = (!enforce || canAccessView(v)) ? '' : 'none';
    });

    // Handle Partners parent group + Doctors/Clinics/Hospitals submenu
    const partnersGroup = document.getElementById('partnersToggle')?.closest('.nav-group');
    if (partnersGroup) {
      const canDoctors = !enforce || canAccessView('doctors');
      const canClinics = !enforce || canAccessView('clinics');
      const canHospitals = !enforce || canAccessView('hospitals');
      const canAnyPartner = !enforce || canAccessView('partners-all') || canDoctors || canClinics || canHospitals;
      partnersGroup.style.display = canAnyPartner ? '' : 'none';
    }

    // Hide WABA "Manage Integration" button if user lacks Settings access
    const manageWabaBtn = document.getElementById('manageWabaBtn');
    if (manageWabaBtn) {
      manageWabaBtn.style.display = (!enforce || canAccessView('settings')) ? '' : 'none';
    }

    // If user is currently standing on a restricted view (e.g., direct URL hash), redirect out immediately
    if (enforce && state.currentView && !canAccessView(state.currentView, { allowOwnProfile: true })) {
      const fallback = getFirstAllowedView();
      if (fallback && fallback !== state.currentView) {
        if (window.history?.replaceState) {
          window.history.replaceState(null, '', '#' + fallback);
        } else {
          window.location.hash = '#' + fallback;
        }
        switchView(fallback);
      }
    }
  }

  function syncRoleScopedControls() {
    const addBtn = document.getElementById('openAddPartnerBtn');
    if (addBtn) {
      addBtn.style.display = state.isAdmin ? '' : 'none';
    }
    syncSidebarPermissions();
  }

  async function loadScopedLeadsFromServer(silent = false) {
    try {
      const res = await fetchJson('/api/crm/leads');
      state.isAdmin = Boolean(res.is_admin);
      state.currentUser = res.current_user || null;
      state.salespeople = Array.isArray(res.salespeople) ? res.salespeople : [];
      state.uploadHistory = Array.isArray(res.upload_history) ? res.upload_history : [];
      state.campaigns = Array.isArray(res.campaigns) ? res.campaigns : [];
      state.partners = (res.leads || []).map((p, i) => normalizePartner(p, i));
      state.leadsLoaded = true;
      if (!state.reportsModeUserSelected) {
        state.reportsMode = state.partners.length > 0 ? 'leads' : 'campaigns';
      }

      // Default Admin's upload assignee to first non-admin salesperson if not yet selected
      if (state.isAdmin && !state.uploadAssignUserId && state.salespeople.length > 0) {
        const firstSales = state.salespeople.find(u => u.role_slug !== 'super_admin' && u.role_slug !== 'admin') || state.salespeople[0];
        if (firstSales) state.uploadAssignUserId = String(firstSales.id);
      }

      syncRoleScopedControls();
      syncDashboardCounts();
      renderDashboardFollowups();
      renderDashboardCampaigns();
      if (!silent) refreshCurrentView();
    } catch (_) {
      state.partners = [];
      state.campaigns = [];
      state.isAdmin = false;
      state.salespeople = [];
      state.uploadHistory = [];
      state.leadsLoaded = true;
      syncRoleScopedControls();
      syncDashboardCounts();
      renderDashboardFollowups();
      renderDashboardCampaigns();
    }
  }

  function updateLeadStatus(partnerId, newStatus, note = '', preserveFollowup = false) {
    const partner = state.partners.find(p => p.id === partnerId);
    if (!partner || !LEAD_STATUSES.includes(newStatus)) return;
    const prevStatus = partner.status;
    partner.status = newStatus;
    partner.badge = STATUS_BADGE_MAP[newStatus] || 'badge-newlead';
    if (newStatus === 'Onboarded' && !preserveFollowup) partner.followup = 'Completed';
    if (!Array.isArray(partner.statusHistory)) partner.statusHistory = [];
    partner.statusHistory.unshift({
      status: newStatus,
      date: todayISO(),
      note: note || `Status updated from ${prevStatus} to ${newStatus}`
    });
    persistState();
    syncPartnerToServer(partner);
    syncDashboardCounts();
    renderDashboardFollowups();
  }

  function refreshCurrentView() {
    syncDashboardCounts();
    renderDashboardFollowups();
    renderDashboardCampaigns();
    if (state.currentView === 'leads') renderLeadsView();
    else if (state.currentView === 'settlements') renderSettlementsView();
    else if (state.currentView === 'leads-reports') renderLeadsReportsView();
    else if (state.currentView === 'leads-upload') renderLeadsUploadView();
    else if (state.currentView === 'partners-all') renderPartnersView('All', globalSearchInput?.value?.trim() || '');
    else if (state.currentView === 'doctors') renderPartnersView('Doctors', globalSearchInput?.value?.trim() || '');
    else if (state.currentView === 'clinics') renderPartnersView('Clinics', globalSearchInput?.value?.trim() || '');
    else if (state.currentView === 'hospitals') renderPartnersView('Hospitals', globalSearchInput?.value?.trim() || '');
    else if (state.currentView === 'followups') renderFollowupsView();
    else if (state.currentView === 'campaigns') renderCampaignsView('All');
    else if (state.currentView === 'reports') renderReportsView();
  }

  function syncDashboardCounts() {
    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val.toLocaleString();
    };
    state.counts.total = state.partners.length;
    state.counts.doctors = state.partners.filter(p => p.type === 'Doctors').length;
    state.counts.clinics = state.partners.filter(p => p.type === 'Clinics').length;
    state.counts.hospitals = state.partners.filter(p => p.type === 'Hospitals').length;

    setEl('kpiTotalPartners', state.counts.total);
    setEl('kpiDoctors', state.counts.doctors);
    setEl('kpiClinics', state.counts.clinics);
    setEl('kpiHospitals', state.counts.hospitals);

    const countByStatus = (st) => state.partners.filter(p => p.status === st).length;
    setEl('pipeNewLeads', countByStatus('New Lead'));
    setEl('pipeContacted', countByStatus('Contacted'));
    setEl('pipeInterested', countByStatus('Interested'));
    setEl('pipeMeeting', countByStatus('Meeting'));
    setEl('pipeOnboarded', countByStatus('Onboarded'));

    renderDashboardGrowthChart();
  }

  function renderDashboardGrowthChart() {
    const svg = document.getElementById('partnerGrowthSvg');
    if (!svg) return;

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
        label: monthNames[d.getMonth()],
        added: 0,
        total: 0,
      });
    }

    const firstKey = months[0].key;
    let baselineBefore = 0;
    (state.partners || []).forEach(p => {
      const raw = String(p.createdDate || p.created_at || todayISO()).slice(0, 7);
      const ym = /^\d{4}-\d{2}$/.test(raw) ? raw : months[months.length - 1].key;
      const bucket = months.find(m => m.key === ym);
      if (bucket) {
        bucket.added += 1;
      } else if (ym < firstKey) {
        baselineBefore += 1;
      } else {
        months[months.length - 1].added += 1;
      }
    });

    let running = baselineBefore;
    months.forEach(m => {
      running += m.added;
      m.total = running;
    });

    const maxVal = Math.max(0, ...months.map(m => m.total));
    const niceStep = (v) => {
      if (v <= 5) return 1;
      if (v <= 10) return 2;
      if (v <= 25) return 5;
      if (v <= 50) return 10;
      if (v <= 100) return 20;
      if (v <= 250) return 50;
      if (v <= 500) return 100;
      return Math.ceil(v / 5 / 50) * 50;
    };
    const step = niceStep(maxVal);
    const yMax = step * 5;
    const yTicks = [5, 4, 3, 2, 1, 0].map(i => i * step);

    const chartTop = 20;
    const chartBottom = 140;
    const chartH = chartBottom - chartTop;
    const xs = [78, 136, 194, 252, 310, 368];

    const barsHtml = months.map((m, idx) => {
      const cx = xs[idx];
      const barX = cx - 18;
      const totalH = yMax > 0 ? Math.round((m.total / yMax) * chartH) : 0;
      const addedH = yMax > 0 ? Math.round((m.added / yMax) * chartH) : 0;
      const baseH = Math.max(0, totalH - addedH);
      const totalY = chartBottom - totalH;
      const baseY = chartBottom - baseH;
      return {
        cx,
        totalY,
        total: m.total,
        added: m.added,
        label: m.label,
        markup: `
          <g class="bar-group">
            ${baseH > 0 ? `<rect x="${barX}" y="${baseY}" width="36" height="${baseH}" fill="url(#barBlue)" />` : ''}
            ${addedH > 0 ? `<rect x="${barX}" y="${totalY}" width="36" height="${addedH}" rx="2" fill="url(#barGreen)" />` : ''}
            ${m.total > 0 ? `<text x="${cx}" y="${Math.max(13, totalY - 5)}" text-anchor="middle" fill="#0f2547" font-size="10" font-weight="700">${m.total}</text>` : ''}
          </g>
        `
      };
    });

    const linePoints = barsHtml.map(b => `${b.cx},${b.totalY}`).join(' ');

    svg.innerHTML = `
      <g class="chart-grid" stroke="#e9eef5" stroke-width="1">
        <line x1="42" y1="20" x2="410" y2="20" />
        <line x1="42" y1="44" x2="410" y2="44" />
        <line x1="42" y1="68" x2="410" y2="68" />
        <line x1="42" y1="92" x2="410" y2="92" />
        <line x1="42" y1="116" x2="410" y2="116" />
        <line x1="42" y1="140" x2="410" y2="140" stroke="#cbd5e1" />
        <line x1="42" y1="20" x2="42" y2="144" stroke="#cbd5e1" />
      </g>
      <g class="y-labels" fill="#475569" font-size="11" font-weight="500" text-anchor="end">
        ${yTicks.map((t, i) => `<text x="36" y="${24 + i * 24}">${t.toLocaleString()}</text>`).join('')}
      </g>
      <defs>
        <linearGradient id="barBlue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a5d8ff"/>
          <stop offset="100%" stop-color="#d0ebff"/>
        </linearGradient>
        <linearGradient id="barGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#74df8b"/>
          <stop offset="100%" stop-color="#9be8aa"/>
        </linearGradient>
      </defs>
      ${barsHtml.map(b => b.markup).join('')}
      <polyline fill="none" stroke="#168a3f" stroke-width="2.4" points="${linePoints}" />
      <g fill="#ffffff" stroke="#168a3f" stroke-width="2.2">
        ${barsHtml.map(b => `<circle cx="${b.cx}" cy="${b.totalY}" r="3.8" />`).join('')}
      </g>
      <g stroke="#cbd5e1" stroke-width="1">
        ${xs.map(x => `<line x1="${x}" y1="140" x2="${x}" y2="145" />`).join('')}
      </g>
      <g class="x-labels" fill="#334155" font-size="11.5" font-weight="500" text-anchor="middle">
        ${barsHtml.map(b => `<text x="${b.cx}" y="160">${b.label}</text>`).join('')}
      </g>
    `;
  }

  // ---- DOM ELEMENTS ----
  const sidebar = document.getElementById('sidebar');
  const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
  const partnersToggle = document.getElementById('partnersToggle');
  const partnersSubmenu = document.getElementById('partnersSubmenu');
  const viewDashboard = document.getElementById('view-dashboard');
  const viewDynamic = document.getElementById('view-dynamic');
  const pageMainHeading = document.getElementById('pageMainHeading');
  const pageSubHeading = document.getElementById('pageSubHeading');
  const modalBackdrop = document.getElementById('crmModalBackdrop');
  const modalContent = document.getElementById('crmModalContent');
  const toastEl = document.getElementById('crmToast');
  const globalSearchInput = document.getElementById('globalSearchInput');

  // ---- TOAST HELPER ----
  let toastTimeout;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  // ---- REUSABLE PAGINATION HELPER ----
  function paginateArray(items, currentPage, pageSize) {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(Math.max(1, currentPage), totalPages);
    const startIdx = (safePage - 1) * pageSize;
    const endIdx = Math.min(startIdx + pageSize, totalItems);
    const pageItems = items.slice(startIdx, endIdx);
    return {
      pageItems,
      totalItems,
      totalPages,
      currentPage: safePage,
      startRow: totalItems === 0 ? 0 : startIdx + 1,
      endRow: endIdx
    };
  }

  function buildWindowedPagesHTML(currentPage, totalPages, dataAttr, extraStyle = '') {
    const pages = [];
    if (totalPages <= 7) {
      for (let p = 1; p <= totalPages; p++) pages.push(p);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let p = start; p <= end; p++) pages.push(p);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    const styleAttr = extraStyle ? ` style="${extraStyle}"` : '';
    return pages.map(p => {
      if (p === '...') return `<span class="page-ellipsis">…</span>`;
      return `<button class="page-btn ${p === currentPage ? 'active' : ''}"${styleAttr} ${dataAttr}="${p}">${p}</button>`;
    }).join('');
  }

  function renderPaginationBarHTML(pager, pageSize, prefix) {
    const pageButtonsHTML = buildWindowedPagesHTML(pager.currentPage, pager.totalPages, `data-${prefix}-page`);

    return `
      <div class="pagination-bar">
        <div class="pagination-info">
          <span>Showing <strong>${pager.startRow}</strong> to <strong>${pager.endRow}</strong> of <strong>${pager.totalItems}</strong> entries</span>
          <label style="display:inline-flex;align-items:center;gap:6px;">
            <span>Rows per page:</span>
            <select class="page-size-select" id="${prefix}PageSizeSelect">
              <option value="5" ${pageSize === 5 ? 'selected' : ''}>5</option>
              <option value="8" ${pageSize === 8 ? 'selected' : ''}>8</option>
              <option value="10" ${pageSize === 10 ? 'selected' : ''}>10</option>
              <option value="15" ${pageSize === 15 ? 'selected' : ''}>15</option>
              <option value="25" ${pageSize === 25 ? 'selected' : ''}>25</option>
              <option value="50" ${pageSize === 50 ? 'selected' : ''}>50</option>
            </select>
          </label>
        </div>
        <div class="pagination-controls">
          <button class="page-btn" data-${prefix}-page="${pager.currentPage - 1}" ${pager.currentPage <= 1 ? 'disabled' : ''}>‹ Prev</button>
          ${pageButtonsHTML}
          <button class="page-btn" data-${prefix}-page="${pager.currentPage + 1}" ${pager.currentPage >= pager.totalPages ? 'disabled' : ''}>Next ›</button>
        </div>
      </div>
    `;
  }

  function bindPaginationEvents(container, prefix, pageKey, sizeKey, reRenderFn) {
    container.querySelectorAll(`[data-${prefix}-page]`).forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.pagination[pageKey] = Number(btn.getAttribute(`data-${prefix}-page`));
        reRenderFn();
      });
    });

    const sizeSelect = container.querySelector(`#${prefix}PageSizeSelect`);
    if (sizeSelect) {
      sizeSelect.addEventListener('change', (e) => {
        state.pagination[sizeKey] = Number(e.target.value);
        state.pagination[pageKey] = 1;
        reRenderFn();
      });
    }
  }

  // ---- SIDEBAR COLLAPSE & MOBILE DRAWER ----
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const viewModeSelector = document.getElementById('viewModeSelector');

  function closeMobileSidebar() {
    sidebar.classList.remove('mobile-open');
    sidebarBackdrop?.classList.remove('active');
  }

  sidebarCollapseBtn?.addEventListener('click', () => {
    const isMobileOrTablet = window.innerWidth <= 1024 ||
      document.body.classList.contains('mode-mobile') ||
      document.body.classList.contains('mode-tablet');

    if (isMobileOrTablet) {
      const opened = sidebar.classList.toggle('mobile-open');
      sidebarBackdrop?.classList.toggle('active', opened);
    } else {
      sidebar.classList.toggle('collapsed');
    }
  });

  sidebarBackdrop?.addEventListener('click', closeMobileSidebar);

  viewModeSelector?.addEventListener('change', (e) => {
    const mode = e.target.value;
    document.body.classList.remove('force-view-mode', 'mode-system', 'mode-laptop', 'mode-tablet', 'mode-mobile');
    closeMobileSidebar();
    sidebar.classList.remove('collapsed');

    if (mode !== 'auto') {
      if (mode !== 'system') {
        document.body.classList.add('force-view-mode', `mode-${mode}`);
      } else {
        document.body.classList.add('mode-system');
      }
      showToast(`Switched to ${e.target.options[e.target.selectedIndex].text}`);
    } else {
      showToast('Switched to Auto Responsive mode');
    }
  });

  const waSvgIcon = `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2Z" stroke="#16a34a" stroke-width="2"/>
      <path d="M16.56 14.33C16.31 15.03 15.1 15.61 14.52 15.69C13.98 15.77 13.3 15.8 11.02 14.86C8.18 13.68 6.36 10.79 6.22 10.6C6.08 10.41 5.07 9.08 5.07 7.7C5.07 6.32 5.79 5.65 6.06 5.36C6.31 5.09 6.62 5.02 6.82 5.02C7.01 5.02 7.2 5.02 7.37 5.03C7.55 5.04 7.79 4.96 8.02 5.52C8.27 6.12 8.85 7.53 8.92 7.67C8.99 7.82 9.04 7.99 8.94 8.18C8.85 8.37 8.79 8.48 8.65 8.65C8.5 8.81 8.35 8.99 8.22 9.13C8.08 9.28 7.93 9.44 8.09 9.72C8.26 10 8.83 10.94 9.68 11.7C10.77 12.67 11.67 12.98 11.96 13.11C12.24 13.24 12.41 13.21 12.58 13.02C12.75 12.83 13.31 12.17 13.5 11.88C13.69 11.59 13.89 11.64 14.15 11.74C14.41 11.83 15.81 12.52 16.1 12.67C16.38 12.81 16.58 12.88 16.65 13C16.72 13.13 16.81 13.63 16.56 14.33Z" fill="#16a34a"/>
    </svg>
  `;

  // ---- DASHBOARD TABLES PAGINATION ----
  function renderDashboardFollowups() {
    const listEl = document.getElementById('dashboardFollowupList');
    if (!listEl) return;
    if (state.partners.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:24px 16px;color:#64748b;font-size:13px;">
          ${state.isAdmin
            ? 'No leads yet. Upload or add leads to assign them to your sales team.'
            : 'No leads assigned to you yet. Once your Admin assigns fresh leads to your account, they will appear here.'}
        </div>
      `;
      const pagEl = document.getElementById('dashboardFollowupsPagination');
      if (pagEl) pagEl.innerHTML = '';
      return;
    }
    const pager = paginateArray(state.partners, state.pagination.dashFollowupsPage, state.pagination.dashFollowupsSize);
    state.pagination.dashFollowupsPage = pager.currentPage;

    listEl.innerHTML = pager.pageItems.map(p => `
      <div class="followup-row">
        <div class="followup-entity">
          <div class="avatar-circle ${p.color}">${p.initials}</div>
          <div class="entity-info">
            <div class="entity-name">${p.name}</div>
            <div class="entity-sub">${p.specialty} • ${p.city}</div>
          </div>
        </div>
        <div class="followup-time">
          <button type="button" class="fu-inline-edit-btn" data-edit-followup="${p.id}" title="Click to fix / schedule follow-up date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>${p.followup}</span>
          </button>
        </div>
        <div class="followup-status">
          <span class="status-badge ${p.badge}">${p.status}</span>
        </div>
        <div class="followup-actions">
          <button class="icon-action-btn wa-btn" data-wa="${p.name}" data-wa-phone="${p.phone}" title="Send WhatsApp Message to ${p.name}" aria-label="WhatsApp">
            ${waSvgIcon}
          </button>
        </div>
      </div>
    `).join('') + `
      <div class="pagination-bar" style="padding-top:10px;margin-top:4px;">
        <div class="pagination-info" style="font-size:12px;">
          <span>Showing <strong>${pager.startRow}-${pager.endRow}</strong> of <strong>${pager.totalItems}</strong></span>
        </div>
        <div class="pagination-controls">
          <button class="page-btn" style="height:28px;min-width:28px;font-size:12px;" data-dash-fu-page="${pager.currentPage - 1}" ${pager.currentPage <= 1 ? 'disabled' : ''}>‹</button>
          ${buildWindowedPagesHTML(pager.currentPage, pager.totalPages, 'data-dash-fu-page', 'height:28px;min-width:28px;font-size:12px;')}
          <button class="page-btn" style="height:28px;min-width:28px;font-size:12px;" data-dash-fu-page="${pager.currentPage + 1}" ${pager.currentPage >= pager.totalPages ? 'disabled' : ''}>›</button>
        </div>
      </div>
    `;

    listEl.querySelectorAll('[data-dash-fu-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.pagination.dashFollowupsPage = Number(btn.getAttribute('data-dash-fu-page'));
        renderDashboardFollowups();
      });
    });
  }

  function renderDashboardCampaigns() {
    const campEl = document.getElementById('dashboardCampaignList');
    if (!campEl) return;
    if (state.campaigns.length === 0) {
      campEl.innerHTML = `
        <div style="text-align:center;padding:24px 16px;color:#64748b;font-size:13px;">
          No WhatsApp campaigns launched yet.
        </div>
      `;
      return;
    }
    const pager = paginateArray(state.campaigns, state.pagination.dashCampaignsPage, state.pagination.dashCampaignsSize);
    state.pagination.dashCampaignsPage = pager.currentPage;

    campEl.innerHTML = pager.pageItems.map(c => `
      <div class="campaign-row">
        <div class="campaign-entity">
          <div class="campaign-icon-circle">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M18 6L9 10H5a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h4l9 4V6z" fill="#6d28d9"/>
              <path d="M7 15l1 4h2.2l-.7-4" fill="#6d28d9"/>
              <path d="M20.5 9.5a3.5 3.5 0 0 1 0 5" stroke="#6d28d9" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="entity-info">
            <div class="entity-name">${c.title}</div>
            <div class="entity-sub">${c.segment} • ${c.date}</div>
          </div>
        </div>
        <div class="campaign-status">
          <span class="status-badge badge-completed">${c.status}</span>
        </div>
        <div class="campaign-stats">
          <div class="stat-col"><div class="stat-num">${c.sent.toLocaleString()}</div><div class="stat-lbl">Sent</div></div>
          <div class="stat-col"><div class="stat-num">${c.delivered.toLocaleString()}</div><div class="stat-lbl">Delivered</div></div>
          <div class="stat-col"><div class="stat-num">${c.read.toLocaleString()}</div><div class="stat-lbl">Read</div></div>
          <div class="stat-col"><div class="stat-num">${c.replied.toLocaleString()}</div><div class="stat-lbl">Replied</div></div>
        </div>
      </div>
    `).join('') + `
      <div class="pagination-bar" style="padding-top:10px;margin-top:4px;">
        <div class="pagination-info" style="font-size:12px;">
          <span>Showing <strong>${pager.startRow}-${pager.endRow}</strong> of <strong>${pager.totalItems}</strong></span>
        </div>
        <div class="pagination-controls">
          <button class="page-btn" style="height:28px;min-width:28px;font-size:12px;" data-dash-camp-page="${pager.currentPage - 1}" ${pager.currentPage <= 1 ? 'disabled' : ''}>‹</button>
          ${buildWindowedPagesHTML(pager.currentPage, pager.totalPages, 'data-dash-camp-page', 'height:28px;min-width:28px;font-size:12px;')}
          <button class="page-btn" style="height:28px;min-width:28px;font-size:12px;" data-dash-camp-page="${pager.currentPage + 1}" ${pager.currentPage >= pager.totalPages ? 'disabled' : ''}>›</button>
        </div>
      </div>
    `;

    campEl.querySelectorAll('[data-dash-camp-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        state.pagination.dashCampaignsPage = Number(btn.getAttribute('data-dash-camp-page'));
        renderDashboardCampaigns();
      });
    });
  }

  renderDashboardFollowups();
  renderDashboardCampaigns();
  syncDashboardCounts();

  // ---- VIEW NAVIGATION ----
  const viewMeta = {
    'dashboard': {
      title: 'Welcome to <span class="text-green">AyushDoc CRM</span> <span class="wave-emoji">👋</span>',
      sub: 'Manage doctors, clinics and hospitals, track follow-ups and run WhatsApp campaigns.',
      actions: ['add-partner', 'new-followup', 'wa-campaign']
    },
    'partners-all': {
      title: 'All <span class="text-green">Partners Directory</span>',
      sub: 'Browse, filter, and manage all onboarded and prospective Doctors, Clinics, and Hospitals.',
      actions: ['add-partner']
    },
    'doctors': {
      title: 'Registered <span class="text-green">Doctors</span> (876)',
      sub: 'Manage Ayurveda, Homeopathy, Siddha, Unani & Naturopathy doctors across regions.',
      actions: ['add-partner']
    },
    'clinics': {
      title: 'Partner <span class="text-green">Clinics</span> (258)',
      sub: 'Track clinic partnerships, Panchakarma centers, and specialty outpatient clinics.',
      actions: ['add-partner']
    },
    'hospitals': {
      title: 'Partner <span class="text-green">Hospitals</span> (114)',
      sub: 'Manage multi-specialty AYUSH hospitals, inpatient facilities, and institutional tie-ups.',
      actions: ['add-partner']
    },
    'leads': {
      title: 'Leads &amp; <span class="text-green">Status Pipeline</span>',
      sub: 'Update lead stages inline, track follow-ups, and submit sales person reports.',
      actions: ['add-partner', 'new-followup']
    },
    'leads-upload': {
      title: 'Bulk <span class="text-green">Leads Upload</span>',
      sub: 'Upload CSV/TSV lead sheets or paste rows, validate duplicates, and import directly into your CRM.',
      actions: []
    },
    'settlements': {
      title: 'Sales Person <span class="text-green">Reporting</span>',
      sub: 'Track submitted lead reports, submission dates, and sales person remarks.',
      actions: []
    },
    'leads-reports': {
      title: 'All Leads <span class="text-green">Reports &amp; Exports</span>',
      sub: 'Filter leads by status, category, settlement state, source & date range — export to CSV, Excel, or PDF.',
      actions: []
    },
    'followups': {
      title: 'Scheduled <span class="text-green">Follow-ups</span>',
      sub: 'Manage upcoming calls, demos, and WhatsApp check-ins with prospective partners.',
      actions: ['new-followup']
    },
    'campaigns': {
      title: 'WhatsApp <span class="text-green">Campaigns</span>',
      sub: 'Broadcast verified WhatsApp Business templates to Doctors, Clinics, and Hospitals.',
      actions: ['wa-campaign']
    },
    'reports': {
      title: 'Campaign <span class="text-green">Analytics &amp; Reports</span>',
      sub: 'Real-time delivery, read receipts, and reply conversion metrics via WhatsApp Business API.',
      actions: []
    },
    'automation': {
      title: 'Workflow <span class="text-green">Automation</span>',
      sub: 'Configure automated WhatsApp triggers, lead assignment rules, and meeting reminders.',
      actions: []
    },
    'user-management': {
      title: 'User <span class="text-green">Management &amp; Access Control</span>',
      sub: 'Manage CRM users, roles, granular module permissions, departments, teams, and security audit logs.',
      actions: []
    },
    'team': {
      title: 'Team &amp; <span class="text-green">Role Management</span>',
      sub: 'Manage CRM administrators, onboarding managers, and regional tele-calling executives.',
      actions: []
    },
    'settings': {
      title: 'CRM &amp; WABA <span class="text-green">Settings</span>',
      sub: 'Configure WhatsApp Business API credentials, templates, and organization preferences.',
      actions: []
    },
    'login': {
      title: 'AyushDoc+ <span class="text-green">Partner CRM Gateway</span>',
      sub: 'Sign in to access your partner network, WhatsApp campaigns, and lead management portal.',
      actions: []
    }
  };

  function syncHeaderActions(viewKey) {
    const allowed = new Set((viewMeta[viewKey]?.actions) || []);
    const wrap = document.querySelector('.welcome-actions');
    const btnMap = {
      'add-partner': document.getElementById('openAddPartnerBtn'),
      'new-followup': document.getElementById('openNewFollowupBtn'),
      'wa-campaign': document.getElementById('openWaCampaignBtn')
    };
    Object.entries(btnMap).forEach(([key, btn]) => {
      if (btn) btn.style.display = allowed.has(key) ? '' : 'none';
    });
    if (wrap) wrap.style.display = allowed.size > 0 ? '' : 'none';
  }
  syncHeaderActions(state.currentView);

  function setActiveSidebarItem(viewKey) {
    document.querySelectorAll('.sidebar-nav .nav-item, .sidebar-nav .submenu-item').forEach(el => {
      el.classList.remove('active');
    });

    if (['doctors', 'clinics', 'hospitals'].includes(viewKey)) {
      partnersToggle.classList.add('active');
      const subEl = document.querySelector(`.submenu-item[data-view="${viewKey}"]`);
      if (subEl) subEl.classList.add('active');
      partnersSubmenu.style.display = 'flex';
      partnersToggle.closest('.nav-group')?.classList.add('open');
    } else {
      const navEl = document.querySelector(`.sidebar-nav .nav-item[data-view="${viewKey}"]`);
      if (navEl) navEl.classList.add('active');
    }

    const activeEl = document.querySelector(`.sidebar-nav [data-view="${viewKey}"]`);
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      try {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (_) {}
    }
  }

  function matchesPartnerQuery(p, q) {
    if (!q) return true;
    const s = q.toLowerCase();
    return (
      p.name.toLowerCase().includes(s) ||
      (p.email && p.email.toLowerCase().includes(s)) ||
      p.city.toLowerCase().includes(s) ||
      p.specialty.toLowerCase().includes(s) ||
      p.type.toLowerCase().includes(s) ||
      p.phone.toLowerCase().includes(s) ||
      p.status.toLowerCase().includes(s) ||
      p.followup.toLowerCase().includes(s)
    );
  }

  const CATEGORY_ORDER = { Doctors: 1, Clinics: 2, Hospitals: 3 };

  function sortPartnersOrderWise(list) {
    return [...list].sort((a, b) => {
      const oa = CATEGORY_ORDER[a.type] || 99;
      const ob = CATEGORY_ORDER[b.type] || 99;
      if (oa !== ob) return oa - ob;
      return 0;
    });
  }

  // ---- PAGINATED PARTNERS TABLE ----
  function renderPartnersView(filterType = 'All', searchQuery = '') {
    const filteredRaw = state.partners.filter(p => {
      const matchesType = filterType === 'All' || p.type === filterType;
      return matchesType && matchesPartnerQuery(p, searchQuery);
    });
    const filtered = filterType === 'All' ? sortPartnersOrderWise(filteredRaw) : filteredRaw;

    const pager = paginateArray(filtered, state.pagination.partnersPage, state.pagination.partnersPageSize);
    state.pagination.partnersPage = pager.currentPage;
    const batch = state.lastUploadedBatch;

    viewDynamic.innerHTML = `
      ${batch ? `
        <div class="panel-card" style="padding:14px 18px;border-color:#bbf7d0;background:#f0fdf4;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div>
              <strong style="color:#15803d;font-size:13.5px;">✓ Auto-distributed "${batch.fileName}" order-wise into Partners Directory</strong>
              <div class="entity-sub" style="margin-top:3px;color:#166534;">
                Doctors: <strong>${batch.byCategory?.Doctors ?? 0}</strong> •
                Clinics: <strong>${batch.byCategory?.Clinics ?? 0}</strong> •
                Hospitals: <strong>${batch.byCategory?.Hospitals ?? 0}</strong>
                (${batch.added} new, ${batch.updated} updated — ordered Doctors → Clinics → Hospitals)
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <button type="button" class="action-pill-btn pill-blue" data-batch-nav="doctors">Doctors (${state.partners.filter(x => x.type === 'Doctors').length})</button>
              <button type="button" class="action-pill-btn pill-green" data-batch-nav="clinics">Clinics (${state.partners.filter(x => x.type === 'Clinics').length})</button>
              <button type="button" class="action-pill-btn" data-batch-nav="hospitals">Hospitals (${state.partners.filter(x => x.type === 'Hospitals').length})</button>
              <button type="button" class="action-pill-btn" data-batch-nav="leads">Leads &amp; Status →</button>
              <button type="button" class="action-pill-btn" id="dismissPartnersBatchBtn">✕</button>
            </div>
          </div>
        </div>
      ` : ''}
      <div class="panel-card">
        <div class="panel-header">
          <div class="filter-tabs">
            <button class="filter-tab ${filterType === 'All' ? 'active' : ''}" data-filter="All">All Partners (${state.partners.length})</button>
            <button class="filter-tab ${filterType === 'Doctors' ? 'active' : ''}" data-filter="Doctors">Doctors (${state.partners.filter(x => x.type === 'Doctors').length})</button>
            <button class="filter-tab ${filterType === 'Clinics' ? 'active' : ''}" data-filter="Clinics">Clinics (${state.partners.filter(x => x.type === 'Clinics').length})</button>
            <button class="filter-tab ${filterType === 'Hospitals' ? 'active' : ''}" data-filter="Hospitals">Hospitals (${state.partners.filter(x => x.type === 'Hospitals').length})</button>
          </div>
          ${state.isAdmin ? `<button type="button" class="btn btn-outline" id="partnersUploadShortcutBtn">📤 Upload Leads</button>` : ''}
        </div>
        <div class="table-no-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Partner Name</th>
                <th>Category</th>
                <th>Specialty • City</th>
                <th>Phone</th>
                <th>Next Follow-up</th>
                <th>Status</th>
                <th>Quick Actions</th>
              </tr>
            </thead>
            <tbody>
              ${pager.pageItems.length === 0 ? `
                <tr>
                  <td colspan="7" style="text-align:center;padding:32px;color:#64748b;">
                    ${state.isAdmin
                      ? 'No partners found. Click <strong>Upload Leads</strong> or <strong>Add Partner</strong> to assign fresh leads.'
                      : 'No leads assigned to your account yet. Your Admin will assign fresh leads to you.'}
                  </td>
                </tr>
              ` : pager.pageItems.map(p => `
                <tr>
                  <td data-label="Partner" class="td-primary">
                    <div class="followup-entity">
                      <div class="avatar-circle ${p.color}">${p.initials}</div>
                      <div class="entity-info">
                        <div class="entity-name">${p.name}</div>
                        ${p.email ? `<div class="entity-sub" style="color:#0284c7;font-size:12px;">✉ ${p.email}</div>` : ''}
                        <div class="entity-sub mobile-only-sub">${p.type.slice(0, -1)} • ${p.specialty} • ${p.city}</div>
                      </div>
                    </div>
                  </td>
                  <td data-label="Category"><strong>${p.type.slice(0, -1)}</strong></td>
                  <td data-label="Specialty • City">${p.specialty} • ${p.city}</td>
                  <td data-label="Phone / WhatsApp" style="white-space:nowrap;">${p.phone}</td>
                  <td data-label="Next Follow-up" style="white-space:nowrap;">📅 ${p.followup}</td>
                  <td data-label="Status"><span class="status-badge ${p.badge}">${p.status}</span></td>
                  <td data-label="Action" class="td-action">
                    <div class="followup-actions">
                      <button class="wa-action-btn" data-wa="${p.name}" data-wa-phone="${p.phone}">
                        ${waSvgIcon}
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBarHTML(pager, state.pagination.partnersPageSize, 'partners')}
      </div>
    `;

    viewDynamic.querySelectorAll('.filter-tab[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.pagination.partnersPage = 1;
        const f = btn.getAttribute('data-filter');
        if (f === 'Doctors') switchView('doctors');
        else if (f === 'Clinics') switchView('clinics');
        else if (f === 'Hospitals') switchView('hospitals');
        else switchView('partners-all');
      });
    });

    viewDynamic.querySelectorAll('[data-batch-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.pagination.partnersPage = 1;
        switchView(btn.getAttribute('data-batch-nav'));
      });
    });
    document.getElementById('dismissPartnersBatchBtn')?.addEventListener('click', () => {
      state.lastUploadedBatch = null;
      renderPartnersView(filterType, searchQuery);
    });
    document.getElementById('partnersUploadShortcutBtn')?.addEventListener('click', () => switchView('leads-upload'));

    bindPaginationEvents(viewDynamic, 'partners', 'partnersPage', 'partnersPageSize', () => {
      renderPartnersView(filterType, searchQuery);
    });
  }

  // ---- LEADS & STATUS PIPELINE VIEW (INTERACTIVE TABLE-FIRST) ----
  function renderLeadsView() {
    const stages = [
      { name: 'New Lead', key: 'New Lead', color: '#2563eb', soft: '#eff6ff', dot: '#3b82f6' },
      { name: 'Contacted', key: 'Contacted', color: '#0284c7', soft: '#f0f9ff', dot: '#0ea5e9' },
      { name: 'Interested', key: 'Interested', color: '#0d9488', soft: '#f0fdfa', dot: '#14b8a6' },
      { name: 'Meeting', key: 'Meeting', color: '#d97706', soft: '#fffbeb', dot: '#f59e0b' },
      { name: 'Onboarded', key: 'Onboarded', color: '#16a34a', soft: '#f0fdf4', dot: '#22c55e' },
      { name: 'Lost', key: 'Lost', color: '#dc2626', soft: '#fef2f2', dot: '#ef4444' }
    ];
    const stageOrder = { 'New Lead': 1, 'Contacted': 2, 'Interested': 3, 'Meeting': 4, 'Onboarded': 5, 'Lost': 0 };

    const getRepStatus = (p) => (p.settlement?.reportStatus === 'Submitted' || p.settlement?.settlementStatus === 'Settled') ? 'Submitted' : 'Pending';
    if (!['All', 'Submitted', 'Pending'].includes(state.leadsFilter.settlement)) {
      state.leadsFilter.settlement = 'All';
    }

    const filteredLeads = state.partners.filter(p => {
      const matchBatch = !state.leadsFilter.onlyLatestBatch || !state.lastUploadedBatch || p.uploadBatch === state.lastUploadedBatch.fileName;
      const matchSt = state.leadsFilter.status === 'All' || p.status === state.leadsFilter.status;
      const matchCat = state.leadsFilter.category === 'All' || p.type === state.leadsFilter.category;
      const repSt = getRepStatus(p);
      const matchSettle = state.leadsFilter.settlement === 'All' || repSt === state.leadsFilter.settlement;
      const matchAssignee = !state.isAdmin || state.leadsFilter.assignee === 'All'
        || (state.leadsFilter.assignee === 'unassigned' ? !p.assignedUserId : String(p.assignedUserId || '') === String(state.leadsFilter.assignee));
      const q = (state.leadsFilter.search || '').trim().toLowerCase();
      const matchQ = !q || matchesPartnerQuery(p, q) || (p.leadSource || '').toLowerCase().includes(q) || (p.assignedTo || '').toLowerCase().includes(q) || (p.settlement?.notes || '').toLowerCase().includes(q);
      return matchBatch && matchSt && matchCat && matchSettle && matchAssignee && matchQ;
    });

    const sortedLeads = [...filteredLeads];
    if (state.leadsFilter.sortBy === 'name-asc') {
      sortedLeads.sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.leadsFilter.sortBy === 'date-desc') {
      sortedLeads.sort((a, b) => String(b.settlement?.settledDate || '').localeCompare(String(a.settlement?.settledDate || '')));
    } else if (state.leadsFilter.sortBy === 'stage-desc') {
      sortedLeads.sort((a, b) => (stageOrder[b.status] || 0) - (stageOrder[a.status] || 0));
    }

    const pager = paginateArray(sortedLeads, state.pagination.leadsPage, state.pagination.leadsPageSize);
    state.pagination.leadsPage = pager.currentPage;

    const hasActiveFilters = state.leadsFilter.onlyLatestBatch || state.leadsFilter.status !== 'All' || state.leadsFilter.category !== 'All' || state.leadsFilter.settlement !== 'All' || (state.isAdmin && state.leadsFilter.assignee !== 'All') || (state.leadsFilter.search || '').trim() !== '';

    const renderStageProgress = (status) => {
      if (status === 'Lost') {
        return `<div class="lp-progress-track" title="Marked as Lost"><span class="lp-progress-lost">Closed / Lost</span></div>`;
      }
      const step = stageOrder[status] || 1;
      const labels = ['New', 'Contacted', 'Interested', 'Meeting', 'Active'];
      return `
        <div class="lp-progress-track" title="Pipeline progress: ${step} of 5 (${status})">
          ${labels.map((lbl, idx) => `<span class="lp-step-dot ${idx + 1 <= step ? 'filled' : ''} ${idx + 1 === step ? 'current' : ''}" title="${lbl}"></span>`).join('')}
          <span class="lp-step-label">${step}/5</span>
        </div>
      `;
    };

    const renderFollowupChip = (followup, partnerId) => {
      const f = (followup || '').trim();
      const lower = f.toLowerCase();
      let cls = 'lp-followup-normal';
      let icon = '📅';
      if (lower === 'completed') {
        cls = 'lp-followup-done';
        icon = '✓';
      } else if (lower.startsWith('today') || lower.startsWith('tomorrow')) {
        cls = 'lp-followup-urgent';
        icon = '⏰';
      }
      return `<button type="button" class="lp-followup-chip ${cls} lp-followup-btn" data-edit-followup="${partnerId}" title="Click to fix / change next follow-up date">${icon} <span>${f || 'Set Date'}</span><span class="lp-fu-caret">▾</span></button>`;
    };

    const totalSubmittedAll = state.partners.filter(p => getRepStatus(p) === 'Submitted').length;
    const totalPendingAll = state.partners.length - totalSubmittedAll;

    viewDynamic.innerHTML = `
      <!-- Interactive Pipeline Stage Summary Strip -->
      <div class="lp-stage-strip" id="leadsStatusTabs">
        <button type="button" class="lp-stage-card ${state.leadsFilter.status === 'All' ? 'active' : ''}" data-lead-st="All" style="--stage-color:#0b57d0;--stage-soft:#eff6ff;">
          <div class="lp-stage-top">
            <span class="lp-stage-name">All Leads</span>
            <span class="lp-stage-count">${state.partners.length}</span>
          </div>
          <div class="lp-stage-meta">${totalSubmittedAll} done • ${totalPendingAll} pending</div>
        </button>
        ${stages.map(s => {
          const stageItems = state.partners.filter(x => x.status === s.key);
          const stageSubmitted = stageItems.filter(x => getRepStatus(x) === 'Submitted').length;
          return `
            <button type="button" class="lp-stage-card ${state.leadsFilter.status === s.key ? 'active' : ''}" data-lead-st="${s.key}" style="--stage-color:${s.color};--stage-soft:${s.soft};">
              <div class="lp-stage-top">
                <span class="lp-stage-name"><span class="lp-stage-dot" style="background:${s.dot};"></span>${s.name}</span>
                <span class="lp-stage-count">${stageItems.length}</span>
              </div>
              <div class="lp-stage-meta">${stageSubmitted} submitted</div>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Main Interactive Leads Workspace Card -->
      <div class="panel-card lp-main-card">
        <div class="lp-toolbar">
          <div class="lp-toolbar-left">
            <div class="lp-search-wrap">
              <span class="lp-search-icon">🔍</span>
              <input type="text" id="leadsInlineSearch" value="${state.leadsFilter.search || ''}" placeholder="Search lead, phone, city..." class="lp-search-input" />
              ${state.leadsFilter.search ? `<button type="button" class="lp-search-clear" id="leadsClearSearchBtn" title="Clear search">✕</button>` : ''}
            </div>
            <select id="leadsCategoryFilter" class="lp-filter-select" aria-label="Filter by category">
              <option value="All" ${state.leadsFilter.category === 'All' ? 'selected' : ''}>All Categories</option>
              <option value="Doctors" ${state.leadsFilter.category === 'Doctors' ? 'selected' : ''}>Doctors</option>
              <option value="Clinics" ${state.leadsFilter.category === 'Clinics' ? 'selected' : ''}>Clinics</option>
              <option value="Hospitals" ${state.leadsFilter.category === 'Hospitals' ? 'selected' : ''}>Hospitals</option>
            </select>
            <select id="leadsSettlementFilter" class="lp-filter-select" aria-label="Filter by report status">
              <option value="All" ${state.leadsFilter.settlement === 'All' ? 'selected' : ''}>All Reports</option>
              <option value="Submitted" ${state.leadsFilter.settlement === 'Submitted' ? 'selected' : ''}>Submitted</option>
              <option value="Pending" ${state.leadsFilter.settlement === 'Pending' ? 'selected' : ''}>Pending</option>
            </select>
            ${state.isAdmin ? `
              <select id="leadsAssigneeFilter" class="lp-filter-select" aria-label="Filter by sales person">
                <option value="All" ${state.leadsFilter.assignee === 'All' ? 'selected' : ''}>All Sales People</option>
                <option value="unassigned" ${state.leadsFilter.assignee === 'unassigned' ? 'selected' : ''}>Unassigned</option>
                ${state.salespeople.map(u => `
                  <option value="${u.id}" ${String(state.leadsFilter.assignee) === String(u.id) ? 'selected' : ''}>${escHtml(u.full_name)} (${escHtml(u.role_name)})</option>
                `).join('')}
              </select>
            ` : ''}
            <select id="leadsSortSelect" class="lp-filter-select" aria-label="Sort leads">
              <option value="default" ${state.leadsFilter.sortBy === 'default' ? 'selected' : ''}>Sort: Default</option>
              <option value="name-asc" ${state.leadsFilter.sortBy === 'name-asc' ? 'selected' : ''}>Name (A–Z)</option>
              <option value="date-desc" ${state.leadsFilter.sortBy === 'date-desc' ? 'selected' : ''}>Submitted Date</option>
              <option value="stage-desc" ${state.leadsFilter.sortBy === 'stage-desc' ? 'selected' : ''}>Stage Progress</option>
            </select>
            ${hasActiveFilters ? `<button type="button" class="lp-reset-btn" id="leadsResetFiltersBtn">Reset</button>` : ''}
          </div>

          <div class="lp-toolbar-right">
            ${state.isAdmin && canAccessView('leads-upload') ? `<button class="btn btn-primary lp-compact-btn" id="leadsGoUploadBtn">📤 Upload &amp; Assign</button>` : ''}
            ${canAccessView('settlements') ? `<button class="btn btn-outline lp-compact-btn" id="leadsGoSettleBtn">📋 Sales Reporting</button>` : ''}
            ${canAccessView('leads-reports') ? `<button class="btn btn-outline lp-compact-btn" id="leadsGoReportsBtn">📊 Reports</button>` : ''}
          </div>
        </div>

        ${state.lastUploadedBatch ? `
          <div class="lp-batch-banner">
            <div class="lp-batch-info">
              <span class="lp-batch-badge">✓ Uploaded</span>
              <span><strong>${state.lastUploadedBatch.fileName}</strong> — ${state.lastUploadedBatch.total} leads (${state.lastUploadedBatch.added} new, ${state.lastUploadedBatch.updated} synced)</span>
            </div>
            <div class="lp-batch-actions">
              <button type="button" class="lp-batch-btn ${state.leadsFilter.onlyLatestBatch ? 'active' : ''}" id="leadsToggleBatchBtn">
                ${state.leadsFilter.onlyLatestBatch ? '✓ Showing Uploaded Sheet Only (Show All)' : 'Show Only Uploaded Sheet Leads'}
              </button>
              <button type="button" class="lp-batch-btn" id="leadsUploadAnotherBtn">+ Upload Another Sheet</button>
              <button type="button" class="lp-batch-close" id="leadsDismissBatchBtn" title="Dismiss banner">✕</button>
            </div>
          </div>
        ` : ''}

        <div class="lp-table-wrap">
          <table class="data-table lp-leads-table">
            <thead>
              <tr>
                <th class="lp-col-lead">Partner / Lead</th>
                <th class="lp-col-contact">Contact &amp; Owner</th>
                <th class="lp-col-stage">Stage</th>
                <th class="lp-col-deal">Report Status</th>
                <th class="lp-col-followup">Follow-up</th>
                <th class="lp-col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${pager.pageItems.length === 0 ? `
                <tr>
                  <td colspan="6" class="lp-empty-cell">
                    <div class="lp-empty-box">
                      <div style="font-size:28px;">${state.partners.length === 0 && !state.isAdmin ? '📋' : '🔎'}</div>
                      <div style="font-weight:700;color:#0f2547;">
                        ${state.partners.length === 0 && !state.isAdmin
                          ? 'No leads assigned to your account yet'
                          : 'No leads match your current filter'}
                      </div>
                      <div style="font-size:13px;color:#64748b;">
                        ${state.partners.length === 0 && !state.isAdmin
                          ? 'Only your Admin can assign fresh leads to your account. Leads belonging to other sales people are kept private.'
                          : 'Try clearing your search or switching to another stage tab above.'}
                      </div>
                      ${hasActiveFilters ? `<button type="button" class="btn btn-outline" id="leadsEmptyResetBtn" style="margin-top:6px;">Show All Leads</button>` : ''}
                    </div>
                  </td>
                </tr>
              ` : pager.pageItems.map(p => {
                const isActivePartner = p.status === 'Onboarded';
                const repSt = getRepStatus(p);
                const isSubmitted = repSt === 'Submitted';
                const typeLabel = p.type.endsWith('s') ? p.type.slice(0, -1) : p.type;
                const repDate = p.settlement?.settledDate || '';
                const repNotes = p.settlement?.notes || '';

                return `
                  <tr class="lp-row ${isActivePartner ? 'lp-row-active' : ''}">
                    <td data-label="Partner / Lead" class="td-primary lp-col-lead">
                      <div class="followup-entity">
                        <div class="avatar-circle ${p.color}">${p.initials}</div>
                        <div class="entity-info lp-entity-info">
                          <div class="lp-name-row">
                            <button type="button" class="lp-name-link" data-open-lead="${p.id}" title="${p.name}">${p.name}</button>
                            <span class="lp-type-pill">${typeLabel}</span>
                          </div>
                          <div class="lp-sub-line" title="${p.specialty} • ${p.city}">${p.specialty} • ${p.city}</div>
                        </div>
                      </div>
                    </td>
                    <td data-label="Contact" class="lp-col-contact">
                      <a href="tel:${p.phone.replace(/\s+/g, '')}" class="lp-phone-link">${p.phone}</a>
                      ${p.email ? `<div class="lp-sub-line" style="color:#0284c7;font-weight:500;" title="${p.email}">✉ ${p.email}</div>` : ''}
                      ${state.isAdmin ? `
                        <div style="margin-top:5px;width:100%;">
                          <select class="lp-assign-select" data-assign-lead-id="${p.id}" title="Assign this lead to a sales person">
                            <option value="" ${!p.assignedUserId ? 'selected' : ''}>Unassigned</option>
                            ${state.salespeople.map(u => `
                              <option value="${u.id}" ${String(p.assignedUserId || '') === String(u.id) ? 'selected' : ''}>👤 ${escHtml(u.full_name)}</option>
                            `).join('')}
                          </select>
                        </div>
                      ` : `<div class="lp-sub-line" title="${p.assignedTo} • ${p.leadSource}">👤 ${escHtml(p.assignedTo)} • ${escHtml(p.leadSource)}</div>`}
                    </td>
                    <td data-label="Stage" class="lp-col-stage">
                      <div class="lp-stage-cell">
                        <select class="inline-status-select ${STATUS_SELECT_CLASS[p.status] || 'st-new'}" data-status-lead-id="${p.id}" aria-label="Stage for ${p.name}">
                          ${LEAD_STATUSES.map(st => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                        </select>
                        ${renderStageProgress(p.status)}
                      </div>
                    </td>
                    <td data-label="Report Status" class="lp-col-deal">
                      <div class="lp-deal-cell" style="gap:4px;">
                        <div class="lp-deal-top">
                          <span class="status-badge ${isSubmitted ? 'badge-settled' : 'badge-partial'}">${repSt}</span>
                        </div>
                        <div class="lp-sub-line" style="font-weight:600;color:${repDate ? '#334155' : '#94a3b8'};">
                          ${repDate ? `📅 ${escHtml(repDate)}` : 'Not submitted'}
                        </div>
                        ${repNotes ? `<div class="lp-sub-line" title="${escHtml(repNotes)}">${escHtml(repNotes)}</div>` : ''}
                      </div>
                    </td>
                    <td data-label="Follow-up" class="lp-col-followup">
                      ${renderFollowupChip(p.followup, p.id)}
                    </td>
                    <td data-label="Actions" class="td-action lp-col-actions">
                      <div class="lp-actions-grid">
                        ${isActivePartner
                          ? `<span class="lp-activated-pill" title="Partner is Onboarded & Active">✓ Active</span>`
                          : `<button type="button" class="action-pill-btn pill-activate" data-quick-activate="${p.id}" title="Activate & Onboard ${p.name} in 1 click">⚡ Activate</button>`
                        }
                        <button type="button" class="action-pill-btn pill-green" data-open-settle="${p.id}" title="Submit or edit sales report">📋 Report</button>
                        <button type="button" class="action-pill-btn pill-blue" data-open-lead="${p.id}" title="View lead details & history">Details</button>
                        <button type="button" class="action-pill-btn pill-wa" data-wa="${p.name}" data-wa-phone="${p.phone}" title="WhatsApp ${p.name}">
                          ${waSvgIcon}<span>WhatsApp</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBarHTML(pager, state.pagination.leadsPageSize, 'leads')}
      </div>
    `;

    // Navigation buttons
    document.getElementById('leadsGoUploadBtn')?.addEventListener('click', () => switchView('leads-upload'));
    document.getElementById('leadsGoSettleBtn')?.addEventListener('click', () => switchView('settlements'));
    document.getElementById('leadsGoReportsBtn')?.addEventListener('click', () => switchView('leads-reports'));

    // Stage summary strip click
    viewDynamic.querySelectorAll('#leadsStatusTabs [data-lead-st]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.leadsFilter.status = btn.getAttribute('data-lead-st');
        state.pagination.leadsPage = 1;
        renderLeadsView();
      });
    });

    // Search input
    const inlineSearch = document.getElementById('leadsInlineSearch');
    if (inlineSearch) {
      inlineSearch.addEventListener('input', (e) => {
        state.leadsFilter.search = e.target.value;
        state.pagination.leadsPage = 1;
        renderLeadsView();
        const el = document.getElementById('leadsInlineSearch');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }

    document.getElementById('leadsClearSearchBtn')?.addEventListener('click', () => {
      state.leadsFilter.search = '';
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    // Dropdown filters & sort
    document.getElementById('leadsCategoryFilter')?.addEventListener('change', (e) => {
      state.leadsFilter.category = e.target.value;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    document.getElementById('leadsSettlementFilter')?.addEventListener('change', (e) => {
      state.leadsFilter.settlement = e.target.value;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    document.getElementById('leadsAssigneeFilter')?.addEventListener('change', (e) => {
      state.leadsFilter.assignee = e.target.value;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    document.getElementById('leadsSortSelect')?.addEventListener('change', (e) => {
      state.leadsFilter.sortBy = e.target.value;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    const resetAllFilters = () => {
      state.leadsFilter.status = 'All';
      state.leadsFilter.category = 'All';
      state.leadsFilter.settlement = 'All';
      state.leadsFilter.assignee = 'All';
      state.leadsFilter.sortBy = 'default';
      state.leadsFilter.search = '';
      state.leadsFilter.onlyLatestBatch = false;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    };
    document.getElementById('leadsResetFiltersBtn')?.addEventListener('click', resetAllFilters);
    document.getElementById('leadsEmptyResetBtn')?.addEventListener('click', resetAllFilters);

    // Admin inline lead assignment dropdown
    viewDynamic.querySelectorAll('[data-assign-lead-id]').forEach(sel => {
      sel.addEventListener('change', async () => {
        const pid = Number(sel.getAttribute('data-assign-lead-id'));
        const newUid = sel.value ? Number(sel.value) : null;
        try {
          const out = await fetchJson(`/api/crm/leads/${pid}`, {
            method: 'PUT',
            body: JSON.stringify({ assigned_user_id: newUid })
          });
          const p = state.partners.find(x => x.id === pid);
          if (p && out.lead) {
            p.assignedUserId = out.lead.assignedUserId;
            p.assignedTo = out.lead.assignedTo;
          }
          showToast(`Assigned ${p?.name || 'lead'} to ${out.lead?.assignedTo || 'Unassigned'}!`);
          renderLeadsView();
        } catch (err) {
          showToast(err.message || 'Could not assign lead.');
          renderLeadsView();
        }
      });
    });

    document.getElementById('leadsToggleBatchBtn')?.addEventListener('click', () => {
      state.leadsFilter.onlyLatestBatch = !state.leadsFilter.onlyLatestBatch;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });
    document.getElementById('leadsUploadAnotherBtn')?.addEventListener('click', () => switchView('leads-upload'));
    document.getElementById('leadsDismissBatchBtn')?.addEventListener('click', () => {
      state.lastUploadedBatch = null;
      state.leadsFilter.onlyLatestBatch = false;
      state.pagination.leadsPage = 1;
      renderLeadsView();
    });

    // 1-Click Quick Activate per row
    viewDynamic.querySelectorAll('[data-quick-activate]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.getAttribute('data-quick-activate'));
        const lead = state.partners.find(x => x.id === pid);
        updateLeadStatus(pid, 'Onboarded', 'Quick-activated from Leads Pipeline table');
        showToast(`✓ ${lead?.name || 'Lead'} is now Activated (Onboarded)!`);
        renderLeadsView();
      });
    });

    // Inline stage dropdown
    viewDynamic.querySelectorAll('[data-status-lead-id]').forEach(sel => {
      sel.addEventListener('change', () => {
        const pid = Number(sel.getAttribute('data-status-lead-id'));
        const newSt = sel.value;
        const lead = state.partners.find(x => x.id === pid);
        updateLeadStatus(pid, newSt);
        showToast(`Updated ${lead?.name || 'Lead'} status to "${newSt}"`);
        renderLeadsView();
      });
    });

    viewDynamic.querySelectorAll('[data-open-settle]').forEach(btn => {
      btn.addEventListener('click', () => openSettlementModal(Number(btn.getAttribute('data-open-settle'))));
    });

    viewDynamic.querySelectorAll('[data-open-lead]').forEach(btn => {
      btn.addEventListener('click', () => openLeadDetailModal(Number(btn.getAttribute('data-open-lead'))));
    });

    bindPaginationEvents(viewDynamic, 'leads', 'leadsPage', 'leadsPageSize', renderLeadsView);
  }

  // ---- LEADS UPLOAD VIEW (CSV / TSV / PASTE / DEMO BATCH) ----
  function parseCSVText(text) {
    const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').filter(l => l.trim().length > 0);
    if (lines.length === 0) return [];

    const parseLineWithDelim = (line, delim) => {
      const cells = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else { inQuotes = !inQuotes; }
        } else if (ch === delim && !inQuotes) {
          cells.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      cells.push(cur.trim());
      return cells;
    };

    const headerKeywords = [
      'name', 'leadname', 'partnername', 'doctorname', 'clinicname', 'hospitalname',
      'pharmacyname', 'entityname', 'clientname', 'customername', 'partner', 'doctor',
      'clinic', 'hospital', 'pharmacy', 'entity', 'phone', 'whatsapp', 'mobile',
      'contact', 'contactnumber', 'email', 'emailid', 'mail', 'city', 'location',
      'specialty', 'speciality', 'status', 'stage', 'statusofthelead',
      'deal', 'amount', 'paid', 'source', 'category', 'type', 'doctorclinicorhospital',
      'doctorclinic'
    ];

    let headerRowIdx = -1;
    let delimiter = ',';
    let rawHeaders = [];
    const scanLimit = Math.min(10, lines.length);
    for (let li = 0; li < scanLimit; li++) {
      const candLine = lines[li];
      const candDelim = candLine.includes('\t') && !candLine.includes(',')
        ? '\t'
        : (candLine.includes(';') && !candLine.includes(',') ? ';' : ',');
      const candCells = parseLineWithDelim(candLine, candDelim).map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
      if (candCells.length >= 2 && candCells.some(h => headerKeywords.includes(h) || headerKeywords.some(k => h.includes(k)))) {
        headerRowIdx = li;
        delimiter = candDelim;
        rawHeaders = candCells;
        break;
      }
    }

    const hasHeader = headerRowIdx !== -1;
    if (!hasHeader) {
      const firstLine = lines[0];
      delimiter = firstLine.includes('\t') && !firstLine.includes(',')
        ? '\t'
        : (firstLine.includes(';') && !firstLine.includes(',') ? ';' : ',');
    }
    const parseLine = (line) => parseLineWithDelim(line, delimiter);
    const startIdx = hasHeader ? headerRowIdx + 1 : 0;
    if (startIdx >= lines.length) return [];

    const colIdx = (aliases, fallbackIdx) => {
      if (!hasHeader) return fallbackIdx;
      for (const a of aliases) {
        const exact = rawHeaders.findIndex(h => h === a);
        if (exact !== -1) return exact;
      }
      for (const a of aliases) {
        const partial = rawHeaders.findIndex(h => h.includes(a));
        if (partial !== -1) return partial;
      }
      return -1;
    };

    // Primary new 5-column template mappings
    let idxName = colIdx([
      'leadname', 'partnername', 'doctorname', 'clinicname', 'hospitalname',
      'pharmacyname', 'entityname', 'clientname', 'customername',
      'name', 'partner', 'doctor', 'clinic', 'hospital', 'pharmacy', 'entity', 'title'
    ], 0);
    const idxEmail = colIdx(['emailid', 'email', 'mail', 'emailaddress', 'contactemail'], 1);
    const idxPhone = colIdx(['contactnumber', 'contactno', 'phone', 'phonenumber', 'whatsapp', 'mobile', 'mobileno', 'contact', 'tel'], 2);
    const idxType = colIdx(['doctorclinicorhospital', 'doctorclinichospital', 'doctorclinic', 'category', 'partnertype', 'type', 'segment'], 3);
    const idxStatus = colIdx(['statusofthelead', 'leadstatus', 'status', 'stage'], 4);

    // Optional / legacy columns
    const idxSpec = colIdx(['specialty', 'speciality', 'system', 'department'], -1);
    const idxCity = colIdx(['city', 'location', 'district', 'place', 'area', 'region'], -1);
    const idxSource = colIdx(['leadsource', 'source', 'channel'], -1);
    const idxAssigned = colIdx(['assignedto', 'assigned', 'owner', 'executive', 'rep'], -1);
    const idxDeal = colIdx(['dealvalue', 'totalvalue', 'deal', 'amount', 'total', 'revenue', 'value', 'price', 'mrp', 'rate', 'cost', 'sales', 'net'], -1);
    const idxPaid = colIdx(['paidamount', 'settledamount', 'paid', 'collected', 'settled'], -1);
    const idxFollowup = colIdx(['nextfollowup', 'followup'], -1);

    if (hasHeader && idxName === -1) {
      const sampleCols = parseLine(lines[startIdx]);
      const fallbackNameIdx = sampleCols.findIndex((val, cIdx) => {
        if (cIdx === idxPhone || cIdx === idxDeal || cIdx === idxPaid || cIdx === idxEmail) return false;
        const v = (val || '').trim();
        if (!v) return false;
        const isPureNum = /^[\d,.\s₹$%-]+$/.test(v);
        const isDateLike = /^\d{2,4}[-/]\d{1,2}[-/]\d{1,4}/.test(v);
        return !isPureNum && !isDateLike && /[a-zA-Z]/.test(v);
      });
      if (fallbackNameIdx !== -1) idxName = fallbackNameIdx;
    }

    const existingNamePhoneKeys = new Set(
      state.partners.map(p => `${(p.name || '').trim().toLowerCase()}|${(p.phone || '').replace(/[^0-9]/g, '')}`)
    );
    const existingNameCityKeys = new Set(
      state.partners.map(p => `${(p.name || '').trim().toLowerCase()}|${(p.city || '').trim().toLowerCase()}`)
    );
    const existingEmailKeys = new Set(
      state.partners.filter(p => p.email).map(p => (p.email || '').trim().toLowerCase())
    );
    const rows = [];

    for (let i = startIdx; i < lines.length; i++) {
      const cols = parseLine(lines[i]);
      const get = (idx, def = '') => (idx >= 0 && idx < cols.length && cols[idx] !== '' ? cols[idx] : def);

      let name = '';
      let email = '';
      let phone = '';
      let rawType = '';
      let rawStatus = '';
      let specialty = '';
      let city = '';

      if (!hasHeader) {
        if (cols.length === 5) {
          name = cols[0] || '';
          email = cols[1] || '';
          phone = cols[2] || '';
          rawType = cols[3] || '';
          rawStatus = cols[4] || '';
          if (email.replace(/[^0-9]/g, '').length >= 7 && phone.includes('@')) {
            const tmp = email; email = phone; phone = tmp;
          }
        } else if (cols.length <= 4) {
          const emailIdx = cols.findIndex(c => c.includes('@'));
          const phoneIdx = cols.findIndex(c => c.replace(/[^0-9]/g, '').length >= 7);
          const typeIdx = cols.findIndex(c => /doctor|clinic|hospital/i.test(c));
          const statusIdx = cols.findIndex(c => LEAD_STATUSES.some(st => st.toLowerCase() === c.trim().toLowerCase()));

          email = emailIdx >= 0 ? cols[emailIdx] : '';
          phone = phoneIdx >= 0 ? cols[phoneIdx] : '';
          rawType = typeIdx >= 0 ? cols[typeIdx] : '';
          rawStatus = statusIdx >= 0 ? cols[statusIdx] : '';

          const nonMatched = cols.filter((_, idx) => idx !== emailIdx && idx !== phoneIdx && idx !== typeIdx && idx !== statusIdx);
          name = nonMatched[0] || cols[0] || '';
          if (nonMatched.length >= 2 && !city) city = nonMatched[1];
        } else {
          name = get(idxName, '');
          email = get(idxEmail, '');
          phone = get(idxPhone, '');
          rawType = get(idxType, '');
          rawStatus = get(idxStatus, 'New Lead');
          specialty = get(idxSpec, '');
          city = get(idxCity, '');
        }
      } else {
        name = get(idxName, '');
        email = get(idxEmail, '');
        phone = get(idxPhone, '');
        rawType = get(idxType, '');
        rawStatus = get(idxStatus, 'New Lead');
        specialty = get(idxSpec, '');
        city = get(idxCity, '');
      }

      email = String(email || '').trim();
      rawType = String(rawType || '').trim();
      if (!rawType) {
        rawType = /hosp/i.test(name) ? 'Hospitals' : (/clinic|center|centre/i.test(name) ? 'Clinics' : 'Doctors');
      }
      let type = 'Doctors';
      if (/clinic|center|centre/i.test(rawType)) type = 'Clinics';
      else if (/hosp/i.test(rawType)) type = 'Hospitals';
      else if (/doc/i.test(rawType)) type = 'Doctors';
      else if (/clinic|center|centre/i.test(name)) type = 'Clinics';
      else if (/hosp/i.test(name)) type = 'Hospitals';

      if (!specialty) {
        specialty = type === 'Hospitals' ? 'Multi-Specialty AYUSH' : type === 'Clinics' ? 'Panchakarma & Wellness' : 'Ayurveda Consultation';
      }
      if (!city) {
        city = 'Kerala';
      }

      const status = LEAD_STATUSES.find(s => s.toLowerCase() === String(rawStatus || '').trim().toLowerCase()) || 'New Lead';
      const leadSource = get(idxSource, hasHeader ? 'CSV Upload' : 'Quick Paste');
      const assignedTo = get(idxAssigned, 'Rahul Krishnan');
      const defaultDeal = type === 'Hospitals' ? '120000' : type === 'Clinics' ? '55000' : '25000';
      const parsedDeal = Number(String(get(idxDeal, defaultDeal)).replace(/[^0-9.]/g, '')) || 0;
      const dealValue = parsedDeal > 0 ? parsedDeal : Number(defaultDeal);
      const paidAmount = Math.max(0, Number(String(get(idxPaid, '0')).replace(/[^0-9.]/g, '')) || 0);
      const followup = get(idxFollowup, 'Tomorrow, 11:00 AM');

      phone = cleanPhoneString(phone);
      let cleanPhone = phone.replace(/[^0-9]/g, '');
      if (name && (!phone || cleanPhone.length < 7)) {
        phone = '+91 98470 00000';
        cleanPhone = '919847000000';
      }
      const nameKey = name.trim().toLowerCase();
      const cityKey = city.trim().toLowerCase();
      const emailKey = email.toLowerCase();
      const isDuplicate = (nameKey && cleanPhone.length >= 7 && existingNamePhoneKeys.has(`${nameKey}|${cleanPhone}`))
        || (emailKey && existingEmailKeys.has(emailKey))
        || (nameKey && cityKey && existingNameCityKeys.has(`${nameKey}|${cityKey}`));
      const errors = [];
      if (!name) errors.push('Missing Name');

      rows.push({
        rowNum: i + 1,
        name,
        email,
        type,
        specialty,
        city,
        phone,
        status,
        leadSource,
        assignedTo,
        dealValue,
        paidAmount: Math.min(paidAmount, dealValue),
        followup,
        isDuplicate,
        errors,
        isValid: errors.length === 0
      });
    }
    return rows;
  }

  function autoSaveUploadedRows(rows, fileName, sourceLabel = 'CSV Upload') {
    if (!Array.isArray(rows) || rows.length === 0) {
      return { addedCount: 0, updatedCount: 0, skippedCount: 0 };
    }
    const newLeads = [];
    let addedCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;
    const baseId = Date.now();

    rows.forEach((r, idx) => {
      if (!r.isValid) {
        skippedCount++;
        return;
      }
      if (r._autoSaved) return;

      const normName = r.name.trim().toLowerCase();
      const existing = state.partners.find(p => (p.name || '').trim().toLowerCase() === normName);

      if (!existing) {
        const initials = r.name.replace(/^Dr\.\s*/i, '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'LD';
        const newLead = normalizePartner({
          id: baseId + idx,
          initials,
          color: r.type === 'Doctors' ? 'avatar-blue' : r.type === 'Clinics' ? 'avatar-green' : 'avatar-purple',
          name: r.name.trim(),
          email: r.email || '',
          type: r.type,
          specialty: r.specialty,
          city: r.city,
          phone: r.phone,
          status: r.status,
          followup: r.followup,
          leadSource: r.leadSource || sourceLabel,
          assignedTo: r.assignedTo || 'Rahul Krishnan',
          uploadBatch: fileName || 'Uploaded Batch',
          createdDate: todayISO(),
          settlement: {
            dealValue: r.dealValue,
            commissionPct: 12,
            paidAmount: r.paidAmount
          }
        }, idx);

        newLeads.push(newLead);
        state.counts.total++;
        if (r.type === 'Doctors') state.counts.doctors++;
        if (r.type === 'Clinics') state.counts.clinics++;
        if (r.type === 'Hospitals') state.counts.hospitals++;
        addedCount++;
      } else {
        let changed = false;
        existing.uploadBatch = fileName || 'Uploaded Batch';
        if (r.email && existing.email !== r.email) { existing.email = r.email; changed = true; }
        if (r.type && existing.type !== r.type) { existing.type = r.type; changed = true; }
        if (r.specialty && existing.specialty !== r.specialty) { existing.specialty = r.specialty; changed = true; }
        if (r.city && existing.city !== r.city) { existing.city = r.city; changed = true; }
        if (r.phone && existing.phone !== r.phone) { existing.phone = r.phone; changed = true; }
        if (r.assignedTo && existing.assignedTo !== r.assignedTo) { existing.assignedTo = r.assignedTo; changed = true; }
        if (r.status && existing.status !== r.status && LEAD_STATUSES.includes(r.status)) {
          const prevStatus = existing.status;
          existing.status = r.status;
          existing.badge = STATUS_BADGE_MAP[r.status] || 'badge-newlead';
          if (r.status === 'Onboarded') existing.followup = 'Completed';
          if (!Array.isArray(existing.statusHistory)) existing.statusHistory = [];
          existing.statusHistory.unshift({
            status: r.status,
            date: todayISO(),
            note: `Synced from ${fileName || sourceLabel} (${prevStatus} → ${r.status})`
          });
          changed = true;
        }
        const curDeal = existing.settlement?.dealValue || 0;
        const curPaid = existing.settlement?.paidAmount || 0;
        if (r.dealValue !== curDeal || r.paidAmount !== curPaid) {
          const metrics = computeSettlementMetrics({
            dealValue: r.dealValue,
            commissionPct: existing.settlement?.commissionPct ?? 12,
            paidAmount: r.paidAmount
          });
          existing.settlement = {
            ...existing.settlement,
            ...metrics
          };
          changed = true;
        }
        if (changed) updatedCount++;
      }
      r._autoSaved = true;
    });

    if (newLeads.length > 0) {
      const orderedNew = sortPartnersOrderWise(newLeads);
      state.partners = sortPartnersOrderWise([...orderedNew, ...state.partners]);
    } else {
      state.partners = sortPartnersOrderWise(state.partners);
    }

    const totalSaved = addedCount + updatedCount;
    if (totalSaved > 0 || rows.length > 0) {
      const nowStr = new Date().toLocaleString('en-IN', { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' });
      state.uploadHistory.unshift({
        id: Date.now(),
        date: nowStr,
        fileName: fileName || 'Uploaded Batch',
        source: sourceLabel,
        imported: addedCount + updatedCount,
        skipped: skippedCount
      });
      state.pagination.uploadHistoryPage = 1;
    }

    persistState();
    syncDashboardCounts();
    const setKpi = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val.toLocaleString(); };
    setKpi('kpiTotalPartners', state.counts.total);
    setKpi('kpiDoctors', state.counts.doctors);
    setKpi('kpiClinics', state.counts.clinics);
    setKpi('kpiHospitals', state.counts.hospitals);
    renderDashboardFollowups();

    return { addedCount, updatedCount, skippedCount };
  }

  function renderLeadsUploadView() {
    if (!state.isAdmin) {
      viewDynamic.innerHTML = `
        <div class="panel-card" style="max-width:680px;margin:24px auto;text-align:center;padding:36px 24px;">
          <div style="font-size:36px;margin-bottom:10px;">🔒</div>
          <h2 style="margin:0 0 8px;color:#0f2547;">Fresh Lead Upload is Admin Only</h2>
          <p style="color:#475569;font-size:14px;line-height:1.6;margin:0 auto 18px;max-width:480px;">
            Only <strong>Admin / Super Admin</strong> can upload and assign fresh leads to sales person accounts.
            Any leads assigned to your account appear automatically in <strong>Leads &amp; Status</strong> and <strong>Partners</strong>.
          </p>
          <button type="button" class="btn btn-primary" id="nonAdminGoLeadsBtn">Go to My Assigned Leads →</button>
        </div>
      `;
      document.getElementById('nonAdminGoLeadsBtn')?.addEventListener('click', () => switchView('leads'));
      return;
    }

    const validRows = state.pendingUploadRows.filter(r => r.isValid);
    const dupRows = state.pendingUploadRows.filter(r => r.isDuplicate);
    const invalidRows = state.pendingUploadRows.filter(r => !r.isValid);
    const previewPager = paginateArray(
      state.pendingUploadRows,
      state.pagination.uploadPreviewPage,
      state.pagination.uploadPreviewPageSize
    );
    state.pagination.uploadPreviewPage = previewPager.currentPage;

    const historyPager = paginateArray(
      state.uploadHistory,
      state.pagination.uploadHistoryPage,
      state.pagination.uploadHistoryPageSize
    );
    state.pagination.uploadHistoryPage = historyPager.currentPage;

    const selectedAssigneeObj = state.salespeople.find(u => String(u.id) === String(state.uploadAssignUserId))
      || state.salespeople.find(u => u.role_slug !== 'super_admin' && u.role_slug !== 'admin')
      || state.salespeople[0]
      || null;
    if (selectedAssigneeObj && !state.uploadAssignUserId) {
      state.uploadAssignUserId = String(selectedAssigneeObj.id);
    }

    viewDynamic.innerHTML = `
      <div class="upload-ref-shell">
        <div class="panel-card upload-ref-card">
          <div class="upload-ref-header">
            <div class="panel-title"><h2>Upload &amp; Assign Fresh Leads (CSV / Excel)</h2></div>
            <button type="button" class="btn btn-outline upload-hdr-btn" id="downloadSampleCsvBtn">📥 Download CSV Template</button>
          </div>

          <div class="upload-ref-body">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 16px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;margin-bottom:16px;">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:#0f2547;">👤 Assign Fresh Leads To (Sales Person) *</div>
                <div style="font-size:12px;color:#475569;margin-top:2px;">Uploaded leads will ONLY be visible to the selected sales person (and Admin). Other sales people cannot see them.</div>
              </div>
              <select id="uploadAssignUserSelect" class="lp-filter-select" style="min-width:250px;background:#ffffff;font-weight:600;padding:8px 12px;">
                ${state.salespeople.map(u => `
                  <option value="${u.id}" ${String(state.uploadAssignUserId) === String(u.id) ? 'selected' : ''}>
                    ${escHtml(u.full_name)} (${escHtml(u.role_name)} — ${escHtml(u.email)})
                  </option>
                `).join('')}
              </select>
            </div>

            <input type="file" id="leadsFileInput" accept=".csv,.tsv,.txt,.xls,.xlsx,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" style="position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;pointer-events:none;" />
            <div class="upload-dropzone" id="leadsDropzone">
              <div class="upload-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
              </div>
              <h3>Drop your CSV / Excel file here</h3>
              <p>Supports <strong>.csv, .xlsx, .xls, .tsv, .txt</strong> with columns: <strong>Name, Email ID, Contact Number, Doctor / Clinic or Hospital, Status of the Lead</strong></p>
              <div class="upload-actions-row">
                <label for="leadsFileInput" class="btn btn-primary" id="browseCsvBtn" style="cursor:pointer;">Browse File</label>
                <button type="button" class="btn btn-outline" id="loadDemoBatchBtn">⚡ Load 5 Sample Leads</button>
              </div>
            </div>

            <div class="upload-ref-field-group">
              <div class="upload-ref-field-header">
                <div class="panel-title"><h2>Quick Paste Bulk Leads</h2></div>
                <button class="btn btn-outline upload-hdr-btn" id="openSingleLeadFromUploadBtn">+ Add Single Lead</button>
              </div>
              <p class="entity-sub upload-paste-hint">Paste comma-separated rows (header optional) and click <strong>Parse &amp; Assign Rows</strong> to save directly to the selected sales person.</p>
              <textarea class="paste-box" id="pasteCsvInput" placeholder="Name,Email ID,Contact Number,Doctor / Clinic or Hospital,Status of the Lead&#10;Dr. Kavya Nair,kavya.nair@ayushhealth.in,+91 98471 22334,Doctor,New Lead"></textarea>
            </div>
          </div>

          <div class="upload-ref-footer">
            <button type="button" class="btn btn-outline upload-ref-cancel" id="clearPasteBtn">Clear</button>
            <button type="button" class="btn btn-primary upload-ref-submit" id="parsePasteBtn">Parse &amp; Assign Rows</button>
          </div>
        </div>

        ${state.pendingUploadRows.length > 0 ? `
          <div class="panel-card upload-ref-card" id="importPreviewCard">
            <div class="upload-ref-header">
              <div class="panel-title"><h2>Import Preview — ${escHtml(state.pendingUploadFileName || 'Parsed Batch')} (${state.pendingUploadRows.length} rows)</h2></div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-outline" id="cancelPreviewBtn">Close Preview</button>
                <button class="btn btn-whatsapp" id="confirmImportLeadsBtn">✓ Open in Leads &amp; Status →</button>
              </div>
            </div>
            <div class="upload-ref-body">
              <div class="preview-summary-bar">
                <div class="preview-badges">
                  <span class="status-badge badge-completed">✓ Valid: ${validRows.length}</span>
                  <span class="status-badge badge-meeting">👤 Assigned To: ${escHtml(state.lastUploadedBatch?.assignedTo || selectedAssigneeObj?.full_name || 'Selected Sales Person')}</span>
                  <span class="status-badge badge-lost">✕ Invalid: ${invalidRows.length}</span>
                </div>
                <span class="entity-sub">Fresh leads are saved directly to the selected sales person's private workspace.</span>
              </div>
              <div class="upload-table-scroll table-compact">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name &amp; Email ID</th>
                      <th>Contact Number</th>
                      <th>Doctor / Clinic or Hospital</th>
                      <th>Status of the Lead</th>
                      <th>Validation</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${previewPager.pageItems.map(r => `
                      <tr>
                        <td class="td-primary">
                          <strong>#${r.rowNum} ${escHtml(r.name || '—')}</strong>
                          <div class="entity-sub" style="color:#0284c7;font-weight:500;">${r.email ? '✉ ' + escHtml(r.email) : '<span style="color:#94a3b8;">No email provided</span>'}</div>
                        </td>
                        <td>
                          <strong>${escHtml(r.phone || 'Missing Contact')}</strong>
                        </td>
                        <td>
                          <strong>${r.type === 'Doctors' ? 'Doctor' : r.type === 'Clinics' ? 'Clinic' : 'Hospital'}</strong>
                          <div class="entity-sub">${escHtml(r.specialty)} • ${escHtml(r.city)}</div>
                        </td>
                        <td>
                          <span class="status-badge ${STATUS_BADGE_MAP[r.status] || 'badge-newlead'}">${escHtml(r.status)}</span>
                        </td>
                        <td>
                          ${!r.isValid
                            ? `<span class="status-badge badge-lost">${escHtml(r.errors.join(', '))}</span>`
                            : `<span class="status-badge badge-completed">Assigned</span>`
                          }
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              ${renderPaginationBarHTML(previewPager, state.pagination.uploadPreviewPageSize, 'uploadPreview')}
            </div>
          </div>
        ` : ''}

        <div class="panel-card upload-ref-card upload-history-card">
          <div class="panel-header upload-history-header">
            <div class="panel-title"><h2>Recent Leads Upload History (${state.uploadHistory.length})</h2></div>
            <button class="btn btn-outline upload-hdr-btn" id="uploadViewAllLeadsBtn">View All Leads →</button>
          </div>
          <div class="upload-table-scroll">
            <table class="data-table upload-history-table">
              <thead>
                <tr>
                  <th>Upload Date &amp; Time</th>
                  <th>Batch / File Name</th>
                  <th>Assigned To</th>
                  <th>Source</th>
                  <th>Leads Imported</th>
                  <th style="text-align:center;">Skipped</th>
                </tr>
              </thead>
              <tbody>
                ${historyPager.pageItems.length === 0 ? `
                  <tr><td colspan="6" style="text-align:center;padding:20px;color:#64748b;">No uploads yet. Select a sales person above and upload fresh leads.</td></tr>
                ` : historyPager.pageItems.map(u => `
                  <tr>
                    <td style="white-space:nowrap;color:#475569;">${escHtml(u.date)}</td>
                    <td><strong>${escHtml(u.fileName)}</strong></td>
                    <td><span class="status-badge badge-interested">👤 ${escHtml(u.assignedTo || 'Unassigned')}</span></td>
                    <td><span class="status-badge badge-contacted">${escHtml(u.source)}</span></td>
                    <td><strong style="color:#15803d;">+${u.imported} leads</strong></td>
                    <td style="text-align:center;font-weight:600;color:#475569;">${u.skipped}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${renderPaginationBarHTML(historyPager, state.pagination.uploadHistoryPageSize, 'uploadHistory')}
        </div>
      </div>
    `;

    const assignSel = document.getElementById('uploadAssignUserSelect');
    assignSel?.addEventListener('change', (e) => {
      state.uploadAssignUserId = e.target.value;
    });

    const fileInput = document.getElementById('leadsFileInput');
    const dropzone = document.getElementById('leadsDropzone');

    const displayParsedPreview = async (rows, fileName, sourceLabel) => {
      const targetUid = document.getElementById('uploadAssignUserSelect')?.value || state.uploadAssignUserId;
      if (!targetUid) {
        showToast('Please select a Sales Person to assign these fresh leads to.');
        return;
      }
      const validRowsToSend = rows.filter(r => r.isValid);
      if (validRowsToSend.length === 0) {
        showToast('No valid lead rows found to upload.');
        return;
      }
      try {
        const res = await fetchJson('/api/crm/leads/bulk', {
          method: 'POST',
          body: JSON.stringify({
            assigned_user_id: Number(targetUid),
            file_name: fileName,
            source_label: sourceLabel,
            leads: validRowsToSend
          })
        });
        rows.forEach(r => { if (r.isValid) r._autoSaved = true; });
        const byCategory = {
          Doctors: validRowsToSend.filter(r => r.type === 'Doctors').length,
          Clinics: validRowsToSend.filter(r => r.type === 'Clinics').length,
          Hospitals: validRowsToSend.filter(r => r.type === 'Hospitals').length
        };
        state.lastUploadedBatch = {
          fileName,
          total: rows.length,
          added: res.addedCount || 0,
          updated: res.updatedCount || 0,
          assignedTo: res.assignedTo || '',
          byCategory
        };
        state.pendingUploadRows = rows;
        state.pendingUploadFileName = fileName;
        state.pagination.uploadPreviewPage = 1;
        await loadScopedLeadsFromServer(true);
        showToast(res.message || `Assigned ${validRowsToSend.length} leads!`);
        renderLeadsUploadView();
        const previewCard = document.getElementById('importPreviewCard');
        if (previewCard) {
          try { previewCard.scrollIntoView({ behavior: 'smooth' }); } catch (_) {}
        }
      } catch (err) {
        showToast(err.message || 'Failed to upload leads.');
      }
    };

    const finishParsedText = (text, fileName) => {
      let csvText = text;
      if (/<table[\s>]/i.test(text)) {
        try {
          const doc = new DOMParser().parseFromString(text, 'text/html');
          const trs = Array.from(doc.querySelectorAll('table tr'));
          csvText = trs.map(tr =>
            Array.from(tr.querySelectorAll('th,td'))
              .map(cell => `"${(cell.textContent || '').trim().replace(/"/g, '""')}"`)
              .join(',')
          ).join('\n');
        } catch (err) {
          console.error(err);
        }
      }
      const parsed = parseCSVText(csvText);
      if (parsed.length === 0) {
        showToast(`No lead rows found in "${fileName}". Check the file format or download the CSV template.`);
        return;
      }
      displayParsedPreview(parsed, fileName, 'CSV / Excel Upload');
    };

    const handleFile = (file) => {
      if (!file) return;
      const lowerName = (file.name || '').toLowerCase();
      const isExcel = lowerName.endsWith('.xlsx') || lowerName.endsWith('.xls');

      if (isExcel && typeof window.XLSX !== 'undefined') {
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const data = new Uint8Array(ev.target.result);
            const workbook = window.XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.SheetNames[0];
            const csv = window.XLSX.utils.sheet_to_csv(workbook.Sheets[firstSheet]);
            finishParsedText(csv, file.name);
          } catch (err) {
            const textReader = new FileReader();
            textReader.onload = (e2) => finishParsedText(String(e2.target.result || ''), file.name);
            textReader.readAsText(file);
          }
        };
        reader.onerror = () => showToast(`Failed to read ${file.name}`);
        reader.readAsArrayBuffer(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => finishParsedText(String(ev.target.result || ''), file.name);
      reader.onerror = () => showToast(`Failed to read ${file.name}`);
      reader.readAsText(file);
    };

    document.getElementById('browseCsvBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
    });
    dropzone?.addEventListener('click', (e) => {
      if (e.target.closest('button, label, a, input')) return;
      if (fileInput) {
        fileInput.value = '';
        fileInput.click();
      }
    });
    fileInput?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) handleFile(f);
      e.target.value = '';
    });

    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });
    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
      handleFile(e.dataTransfer?.files?.[0]);
    });

    document.getElementById('downloadSampleCsvBtn')?.addEventListener('click', () => {
      const sample = [
        'Name,Email ID,Contact Number,Doctor / Clinic or Hospital,Status of the Lead',
        'Dr. Kavya Nair,kavya.nair@ayushhealth.in,+91 98471 22334,Doctor,New Lead',
        'Arogya Wellness Clinic,contact@arogyawellness.org,+91 94462 77889,Clinic,Interested',
        'Sree Dhanwanthari Hospital,info@dhanwantharihospital.com,+91 98952 44110,Hospital,Meeting',
        'Dr. Arvind Pillai,dr.arvind@ayurcare.com,+91 97455 33991,Doctor,Contacted',
        'Nila Siddha Center,care@nilasiddha.in,+91 96338 55221,Clinic,Onboarded'
      ].join('\n');
      const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'AyushDoc_Leads_Upload_Template.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Downloaded AyushDoc_Leads_Upload_Template.csv (5 columns)!');
    });

    document.getElementById('loadDemoBatchBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetUid = Number(document.getElementById('uploadAssignUserSelect')?.value || state.uploadAssignUserId || 1);
      const sfx = String((targetUid * 17) % 89 + 10).padStart(2, '0');
      const demoCsv = [
        'Name,Email ID,Contact Number,Doctor / Clinic or Hospital,Status of the Lead',
        `Dr. Kavya Nair,kavya.${sfx}@ayushhealth.in,+91 98471 223${sfx},Doctor,New Lead`,
        `Arogya Wellness Clinic,contact.${sfx}@arogyawellness.org,+91 94462 778${sfx},Clinic,Interested`,
        `Sree Dhanwanthari Hospital,info.${sfx}@dhanwantharihospital.com,+91 98952 441${sfx},Hospital,Meeting`,
        `Dr. Arvind Pillai,dr.arvind.${sfx}@ayurcare.com,+91 97455 339${sfx},Doctor,Contacted`,
        `Nila Siddha Center,care.${sfx}@nilasiddha.in,+91 96338 552${sfx},Clinic,Onboarded`
      ].join('\n');
      const parsedDemo = parseCSVText(demoCsv);
      displayParsedPreview(parsedDemo, `fresh_leads_batch_u${targetUid}.csv`, 'Sample Batch');
    });

    const pasteBox = document.getElementById('pasteCsvInput');
    if (pasteBox) {
      pasteBox.value = state.pasteCsvText || '';
      pasteBox.addEventListener('input', (e) => {
        state.pasteCsvText = e.target.value;
      });
    }

    document.getElementById('parsePasteBtn')?.addEventListener('click', () => {
      const box = document.getElementById('pasteCsvInput');
      let text = box?.value || '';
      if (!text.trim()) {
        const targetUid = Number(document.getElementById('uploadAssignUserSelect')?.value || state.uploadAssignUserId || 1);
        const sfx = String((targetUid * 23) % 89 + 10).padStart(2, '0');
        text = [
          'Name,Email ID,Contact Number,Doctor / Clinic or Hospital,Status of the Lead',
          `Dr. Meera Menon,meera.${sfx}@ayushhealth.in,+91 98471 334${sfx},Doctor,New Lead`,
          `Prana Wellness Clinic,hello.${sfx}@pranawellness.org,+91 94462 889${sfx},Clinic,Interested`
        ].join('\n');
        state.pasteCsvText = text;
        if (box) box.value = text;
      } else {
        state.pasteCsvText = text;
      }
      const parsed = parseCSVText(text);
      if (parsed.length === 0) {
        showToast('No valid rows found. Paste rows with: Name, Email ID, Contact Number, Doctor / Clinic or Hospital, Status of the Lead.');
        return;
      }
      displayParsedPreview(parsed, 'Pasted Bulk Leads', 'Bulk Paste');
    });

    document.getElementById('clearPasteBtn')?.addEventListener('click', () => {
      state.pasteCsvText = '';
      const box = document.getElementById('pasteCsvInput');
      if (box) box.value = '';
      if (state.pendingUploadFileName === 'Pasted Bulk Leads') {
        state.pendingUploadRows = [];
        state.pendingUploadFileName = '';
        state.pagination.uploadPreviewPage = 1;
        renderLeadsUploadView();
      }
      document.getElementById('pasteCsvInput')?.focus();
    });

    document.getElementById('openSingleLeadFromUploadBtn')?.addEventListener('click', openAddPartnerModal);
    document.getElementById('uploadViewAllLeadsBtn')?.addEventListener('click', () => switchView('leads'));

    document.getElementById('cancelPreviewBtn')?.addEventListener('click', () => {
      state.pendingUploadRows = [];
      state.pendingUploadFileName = '';
      state.pagination.uploadPreviewPage = 1;
      renderLeadsUploadView();
    });

    document.getElementById('confirmImportLeadsBtn')?.addEventListener('click', () => {
      const pendingUnsaved = state.pendingUploadRows.filter(r => !r._autoSaved && r.isValid);
      if (pendingUnsaved.length > 0) {
        const res = autoSaveUploadedRows(
          pendingUnsaved,
          state.pendingUploadFileName || 'Uploaded Batch',
          state.pendingUploadFileName === 'Pasted Bulk Leads' ? 'Bulk Paste' : 'CSV Upload'
        );
        showToast(`Saved ${res.addedCount + res.updatedCount} leads to Leads & Status!`);
      } else {
        showToast('All valid leads are already saved in Leads & Status Pipeline!');
      }
      state.pendingUploadRows = [];
      state.pendingUploadFileName = '';
      state.pagination.uploadPreviewPage = 1;
      switchView('leads');
    });

    bindPaginationEvents(viewDynamic, 'uploadPreview', 'uploadPreviewPage', 'uploadPreviewPageSize', renderLeadsUploadView);
    bindPaginationEvents(viewDynamic, 'uploadHistory', 'uploadHistoryPage', 'uploadHistoryPageSize', renderLeadsUploadView);
  }

  // ---- SIMPLIFIED SALES PERSON REPORTING VIEW ----
  function renderSettlementsView() {
    const allPartners = state.partners;
    const getRepStatus = (p) => (p.settlement?.reportStatus === 'Submitted' || p.settlement?.settlementStatus === 'Settled') ? 'Submitted' : 'Pending';
    const submittedCount = allPartners.filter(p => getRepStatus(p) === 'Submitted').length;
    const pendingCount = allPartners.filter(p => getRepStatus(p) === 'Pending').length;

    if (!['All', 'Submitted', 'Pending'].includes(state.settlementFilter.status)) {
      state.settlementFilter.status = 'All';
    }

    const filtered = allPartners.filter(p => {
      const repSt = getRepStatus(p);
      const matchSt = state.settlementFilter.status === 'All' || repSt === state.settlementFilter.status;
      const q = state.settlementFilter.search.trim().toLowerCase();
      const matchQ = !q
        || matchesPartnerQuery(p, q)
        || (p.settlement?.notes || '').toLowerCase().includes(q)
        || (p.settlement?.settledDate || '').toLowerCase().includes(q)
        || repSt.toLowerCase().includes(q);
      return matchSt && matchQ;
    });

    const pager = paginateArray(filtered, state.pagination.settlementsPage, state.pagination.settlementsPageSize);
    state.pagination.settlementsPage = pager.currentPage;

    viewDynamic.innerHTML = `
      <div class="panel-card">
        <div class="panel-header">
          <div class="filter-tabs" id="settlementStatusTabs">
            <button class="filter-tab ${state.settlementFilter.status === 'All' ? 'active' : ''}" data-settle-st="All">All (${allPartners.length})</button>
            <button class="filter-tab ${state.settlementFilter.status === 'Submitted' ? 'active' : ''}" data-settle-st="Submitted">Submitted (${submittedCount})</button>
            <button class="filter-tab ${state.settlementFilter.status === 'Pending' ? 'active' : ''}" data-settle-st="Pending">Pending (${pendingCount})</button>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <input type="text" id="settlementSearchInput" value="${escHtml(state.settlementFilter.search)}" placeholder="Search lead, city, remarks..." style="padding:7px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;min-width:220px;font-family:inherit;" />
            <button class="btn btn-outline" id="exportSettlementCsvBtn">📥 Export Report CSV</button>
          </div>
        </div>
        <div class="table-no-scroll table-compact">
          <table class="data-table">
            <thead>
              <tr>
                <th>Lead / Partner</th>
                <th style="width:130px;">Report Status</th>
                <th style="width:150px;">Submitted Date</th>
                <th>Remarks / Notes</th>
                <th style="width:110px;text-align:center;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${pager.pageItems.length === 0 ? `
                <tr>
                  <td colspan="5" style="text-align:center;padding:28px;color:#64748b;">
                    ${allPartners.length === 0 && !state.isAdmin
                      ? 'No leads assigned to your account yet. Once your Admin assigns fresh leads, you can submit reports here.'
                      : 'No reporting records match your filter.'}
                  </td>
                </tr>
              ` : pager.pageItems.map(p => {
                const s = p.settlement || {};
                const repSt = getRepStatus(p);
                const isSubmitted = repSt === 'Submitted';
                return `
                  <tr>
                    <td data-label="Lead / Partner" class="td-primary">
                      <div class="followup-entity">
                        <div class="avatar-circle ${p.color}">${p.initials}</div>
                        <div class="entity-info">
                          <div class="entity-name">${escHtml(p.name)}</div>
                          <div class="entity-sub">
                            ${escHtml(p.type.slice(0, -1))} • ${escHtml(p.city)}
                            <span class="lead-mini-status ${p.badge}">${escHtml(p.status)}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td data-label="Report Status">
                      <span class="status-badge ${isSubmitted ? 'badge-settled' : 'badge-partial'}">${repSt}</span>
                    </td>
                    <td data-label="Submitted Date" style="white-space:nowrap;color:#334155;font-weight:600;">
                      ${s.settledDate ? escHtml(s.settledDate) : '<span style="color:#94a3b8;font-weight:500;">Not submitted</span>'}
                    </td>
                    <td data-label="Remarks / Notes">
                      <div style="max-width:340px;white-space:normal;font-size:13px;color:#334155;line-height:1.45;">
                        ${s.notes ? escHtml(s.notes) : '<span style="color:#94a3b8;">—</span>'}
                      </div>
                    </td>
                    <td data-label="Actions" class="td-action" style="vertical-align:middle;">
                      <div class="tpl-actions-col" style="width:94px;min-width:94px;margin:0 auto;">
                        <button type="button" class="action-pill-btn pill-blue" data-manage-settle="${p.id}">${isSubmitted ? 'Edit Report' : 'Report'}</button>
                        ${!isSubmitted ? `<button type="button" class="action-pill-btn pill-green" data-quick-full-settle="${p.id}">✓ Submit</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBarHTML(pager, state.pagination.settlementsPageSize, 'settlements')}
      </div>
    `;

    viewDynamic.querySelectorAll('#settlementStatusTabs [data-settle-st]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.settlementFilter.status = btn.getAttribute('data-settle-st');
        state.pagination.settlementsPage = 1;
        renderSettlementsView();
      });
    });

    const settleSearch = document.getElementById('settlementSearchInput');
    if (settleSearch) {
      settleSearch.addEventListener('input', (e) => {
        state.settlementFilter.search = e.target.value;
        state.pagination.settlementsPage = 1;
        renderSettlementsView();
        const el = document.getElementById('settlementSearchInput');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
    }

    viewDynamic.querySelectorAll('[data-manage-settle]').forEach(btn => {
      btn.addEventListener('click', () => openSettlementModal(Number(btn.getAttribute('data-manage-settle'))));
    });

    viewDynamic.querySelectorAll('[data-quick-full-settle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = Number(btn.getAttribute('data-quick-full-settle'));
        const partner = state.partners.find(x => x.id === pid);
        if (!partner) return;
        const dt = partner.settlement?.settledDate || todayISO();
        partner.settlement = {
          ...partner.settlement,
          reportStatus: 'Submitted',
          settlementStatus: 'Settled',
          settledDate: dt,
          notes: partner.settlement?.notes || 'Submitted by sales person'
        };
        persistState();
        syncPartnerToServer(partner);
        showToast(`Report submitted for ${partner.name}!`);
        renderSettlementsView();
      });
    });

    document.getElementById('exportSettlementCsvBtn')?.addEventListener('click', () => {
      if (filtered.length === 0) {
        showToast('No reporting records to export.');
        return;
      }
      const headers = ['Lead Name,Category,City,Phone,Lead Stage,Report Status,Submitted Date,Remarks,Sales Person'];
      const rows = filtered.map(p => {
        const repSt = getRepStatus(p);
        const dt = p.settlement?.settledDate || '';
        const notes = String(p.settlement?.notes || '').replace(/"/g, '""');
        return `"${p.name}","${p.type}","${p.city}","${p.phone}","${p.status}","${repSt}","${dt}","${notes}","${p.assignedTo || ''}"`;
      });
      const blob = new Blob([[headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `AyushDoc_Sales_Reporting_${todayISO()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Exported Sales Person Reporting CSV!');
    });

    bindPaginationEvents(viewDynamic, 'settlements', 'settlementsPage', 'settlementsPageSize', renderSettlementsView);
  }

  // ---- ALL LEADS REPORTS GENERATION VIEW ----
  function getFilteredReportLeads() {
    const f = state.reportFilter;
    return state.partners.filter(p => {
      if (f.status !== 'All' && p.status !== f.status) return false;
      if (f.category !== 'All' && p.type !== f.category) return false;
      if (f.settlement !== 'All' && p.settlement.settlementStatus !== f.settlement) return false;
      if (f.source !== 'All' && p.leadSource !== f.source) return false;
      if (f.fromDate && p.createdDate < f.fromDate) return false;
      if (f.toDate && p.createdDate > f.toDate) return false;
      return true;
    });
  }

  function exportLeadsCSV(leads, filename) {
    const headers = [
      'Lead Name', 'Category', 'Specialty', 'City', 'Phone', 'Lead Source', 'Assigned To',
      'Created Date', 'Lead Status', 'Follow-up', 'Deal Value (INR)', 'Commission %',
      'Commission (INR)', 'Paid Amount (INR)', 'Pending Balance (INR)', 'Settlement Status',
      'Payment Mode', 'UTR / Reference', 'Settled Date'
    ];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = leads.map(p => [
      p.name, p.type.slice(0, -1), p.specialty, p.city, p.phone, p.leadSource, p.assignedTo,
      p.createdDate, p.status, p.followup, p.settlement.dealValue, p.settlement.commissionPct,
      p.settlement.commissionAmount, p.settlement.paidAmount, p.settlement.pendingAmount,
      p.settlement.settlementStatus, p.settlement.paymentMode, p.settlement.utrNumber, p.settlement.settledDate
    ].map(esc).join(','));

    const csv = [headers.map(esc).join(','), ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename} (${leads.length} leads)!`);
  }

  function exportLeadsExcel(leads, filename) {
    const totalDeal = leads.reduce((s, p) => s + p.settlement.dealValue, 0);
    const totalPaid = leads.reduce((s, p) => s + p.settlement.paidAmount, 0);
    const totalPending = leads.reduce((s, p) => s + p.settlement.pendingAmount, 0);
    const html = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8" /></head>
      <body>
        <h2>AyushDoc+ Partner CRM — All Leads &amp; Settlement Report</h2>
        <p>Generated on: ${new Date().toLocaleString('en-IN')} | Total Leads: ${leads.length} | Total Deal: ${formatINR(totalDeal)} | Settled: ${formatINR(totalPaid)} | Pending: ${formatINR(totalPending)}</p>
        <table border="1" cellspacing="0" cellpadding="6">
          <thead style="background:#0f2547;color:#ffffff;font-weight:bold;">
            <tr>
              <th>Lead Name</th><th>Category</th><th>Specialty</th><th>City</th><th>Phone</th>
              <th>Source</th><th>Assigned To</th><th>Date</th><th>Lead Status</th>
              <th>Deal Value</th><th>Paid Amount</th><th>Pending</th><th>Settlement Status</th><th>UTR / Ref</th>
            </tr>
          </thead>
          <tbody>
            ${leads.map(p => `
              <tr>
                <td>${p.name}</td><td>${p.type.slice(0, -1)}</td><td>${p.specialty}</td><td>${p.city}</td>
                <td>${p.phone}</td><td>${p.leadSource}</td><td>${p.assignedTo}</td><td>${p.createdDate}</td>
                <td>${p.status}</td><td>${p.settlement.dealValue}</td><td>${p.settlement.paidAmount}</td>
                <td>${p.settlement.pendingAmount}</td><td>${p.settlement.settlementStatus}</td><td>${p.settlement.utrNumber || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename} (${leads.length} leads)!`);
  }

  function printLeadsPDFReport(leads) {
    const totalDeal = leads.reduce((s, p) => s + p.settlement.dealValue, 0);
    const totalPaid = leads.reduce((s, p) => s + p.settlement.paidAmount, 0);
    const totalPending = leads.reduce((s, p) => s + p.settlement.pendingAmount, 0);
    const onboarded = leads.filter(p => p.status === 'Onboarded').length;
    const win = window.open('', '_blank', 'width=1050,height=780');
    if (!win) {
      showToast('Please allow pop-ups to open the PDF print preview.');
      return;
    }
    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>AyushDoc+ All Leads Report (${todayISO()})</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; padding: 24px; }
          h1 { margin: 0 0 4px; color: #0f2547; font-size: 22px; }
          .sub { color: #475569; font-size: 12.5px; margin-bottom: 18px; }
          .kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
          .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }
          .kpi .lbl { font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; }
          .kpi .val { font-size: 20px; font-weight: 800; color: #0f2547; margin-top: 4px; }
          table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
          th { background: #0f2547; color: #ffffff; text-align: left; padding: 8px; }
          td { border-bottom: 1px solid #e2e8f0; padding: 7px 8px; }
          tr:nth-child(even) td { background: #f8fafc; }
          @media print { .no-print { display: none; } }
        </style>
      </head>
      <body>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <h1>AyushDoc+ Partner CRM — All Leads &amp; Settlement Report</h1>
            <div class="sub">Generated: ${new Date().toLocaleString('en-IN')} | Records: ${leads.length}</div>
          </div>
          <button class="no-print" onclick="window.print()" style="padding:8px 16px;background:#0b57d0;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;">🖨️ Print / Save PDF</button>
        </div>
        <div class="kpi-row">
          <div class="kpi"><div class="lbl">Total Leads</div><div class="val">${leads.length}</div></div>
          <div class="kpi"><div class="lbl">Onboarded</div><div class="val">${onboarded}</div></div>
          <div class="kpi"><div class="lbl">Total Settled</div><div class="val">${formatINR(totalPaid)}</div></div>
          <div class="kpi"><div class="lbl">Pending Balance</div><div class="val">${formatINR(totalPending)}</div></div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Lead Name</th><th>Category</th><th>City</th><th>Phone</th><th>Source</th>
              <th>Date</th><th>Status</th><th>Deal Value</th><th>Paid</th><th>Pending</th><th>Settlement</th><th>UTR</th>
            </tr>
          </thead>
          <tbody>
            ${leads.map(p => `
              <tr>
                <td><strong>${p.name}</strong></td><td>${p.type.slice(0, -1)}</td><td>${p.city}</td>
                <td>${p.phone}</td><td>${p.leadSource}</td><td>${p.createdDate}</td>
                <td>${p.status}</td><td>${formatINR(p.settlement.dealValue)}</td>
                <td>${formatINR(p.settlement.paidAmount)}</td><td>${formatINR(p.settlement.pendingAmount)}</td>
                <td>${p.settlement.settlementStatus}</td><td>${p.settlement.utrNumber || '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  }

  function renderLeadsReportsView() {
    const filtered = getFilteredReportLeads();
    const sources = Array.from(new Set(state.partners.map(p => p.leadSource).filter(Boolean)));
    const totalDeal = filtered.reduce((s, p) => s + p.settlement.dealValue, 0);
    const totalPaid = filtered.reduce((s, p) => s + p.settlement.paidAmount, 0);
    const totalPending = filtered.reduce((s, p) => s + p.settlement.pendingAmount, 0);
    const onboardedCount = filtered.filter(p => p.status === 'Onboarded').length;
    const convRate = filtered.length ? ((onboardedCount / filtered.length) * 100).toFixed(1) : '0.0';

    const pager = paginateArray(filtered, state.pagination.reportsPage, state.pagination.reportsPageSize);
    state.pagination.reportsPage = pager.currentPage;

    const statusColors = {
      'New Lead': '#2563eb',
      'Contacted': '#0284c7',
      'Interested': '#16a34a',
      'Meeting': '#f59e0b',
      'Onboarded': '#15803d',
      'Lost': '#dc2626'
    };

    const settleBuckets = [
      { key: 'Settled', label: 'Fully Settled', color: '#16a34a' },
      { key: 'Partial', label: 'Partial Settlement', color: '#f59e0b' },
      { key: 'Unsettled', label: 'Unsettled / Pending', color: '#ef4444' }
    ];

    viewDynamic.innerHTML = `
      <div class="rep-shell">
        <div class="panel-card rep-card">
          <div class="rep-card-header">
            <div class="panel-title"><h2>Report Filters &amp; Export Controls</h2></div>
            <div class="rep-export-actions">
              <button class="btn btn-outline rep-btn" id="resetReportFiltersBtn">Reset Filters</button>
              <button class="btn btn-outline rep-btn" id="genCsvReportBtn">📥 Export CSV</button>
              <button class="btn btn-whatsapp rep-btn" id="genExcelReportBtn">📗 Export Excel (.xls)</button>
              <button class="btn btn-primary rep-btn" id="genPdfReportBtn">🖨️ Print / PDF Report</button>
            </div>
          </div>
          <div class="rep-filters-bar">
            <div class="form-group">
              <label for="repFilterStatus">Lead Status</label>
              <select id="repFilterStatus">
                <option value="All" ${state.reportFilter.status === 'All' ? 'selected' : ''}>All Statuses</option>
                ${LEAD_STATUSES.map(st => `<option value="${st}" ${state.reportFilter.status === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="repFilterCategory">Partner Category</label>
              <select id="repFilterCategory">
                <option value="All" ${state.reportFilter.category === 'All' ? 'selected' : ''}>All Categories</option>
                <option value="Doctors" ${state.reportFilter.category === 'Doctors' ? 'selected' : ''}>Doctors</option>
                <option value="Clinics" ${state.reportFilter.category === 'Clinics' ? 'selected' : ''}>Clinics</option>
                <option value="Hospitals" ${state.reportFilter.category === 'Hospitals' ? 'selected' : ''}>Hospitals</option>
              </select>
            </div>
            <div class="form-group">
              <label for="repFilterSettlement">Settlement Status</label>
              <select id="repFilterSettlement">
                <option value="All" ${state.reportFilter.settlement === 'All' ? 'selected' : ''}>All Settlement States</option>
                <option value="Settled" ${state.reportFilter.settlement === 'Settled' ? 'selected' : ''}>Fully Settled</option>
                <option value="Partial" ${state.reportFilter.settlement === 'Partial' ? 'selected' : ''}>Partial</option>
                <option value="Unsettled" ${state.reportFilter.settlement === 'Unsettled' ? 'selected' : ''}>Unsettled</option>
              </select>
            </div>
            <div class="form-group">
              <label for="repFilterSource">Lead Source</label>
              <select id="repFilterSource">
                <option value="All" ${state.reportFilter.source === 'All' ? 'selected' : ''}>All Sources</option>
                ${sources.map(src => `<option value="${src}" ${state.reportFilter.source === src ? 'selected' : ''}>${src}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="repFilterFrom">From Date</label>
              <input type="date" id="repFilterFrom" value="${state.reportFilter.fromDate}" />
            </div>
            <div class="form-group">
              <label for="repFilterTo">To Date</label>
              <input type="date" id="repFilterTo" value="${state.reportFilter.toDate}" />
            </div>
          </div>
        </div>

        <div class="rep-kpi-grid">
          <div class="rep-kpi-card rep-kpi-blue">
            <div class="rep-kpi-title">Matching Leads</div>
            <div class="rep-kpi-value">${filtered.length}</div>
            <div class="rep-kpi-sub"><span class="trend-up">${onboardedCount} Onboarded</span> (${convRate}% conv.)</div>
          </div>
          <div class="rep-kpi-card rep-kpi-purple">
            <div class="rep-kpi-title">Total Pipeline Deal Value</div>
            <div class="rep-kpi-value">${formatINR(totalDeal)}</div>
            <div class="rep-kpi-sub">Across filtered leads</div>
          </div>
          <div class="rep-kpi-card rep-kpi-green">
            <div class="rep-kpi-title">Settled Amount</div>
            <div class="rep-kpi-value">${formatINR(totalPaid)}</div>
            <div class="rep-kpi-sub"><span class="trend-up">${totalDeal ? Math.round((totalPaid / totalDeal) * 100) : 0}%</span> of deal value</div>
          </div>
          <div class="rep-kpi-card rep-kpi-orange">
            <div class="rep-kpi-title">Pending Settlement</div>
            <div class="rep-kpi-value">${formatINR(totalPending)}</div>
            <div class="rep-kpi-sub">Outstanding balance</div>
          </div>
        </div>

        <div class="rep-charts-grid">
          <div class="panel-card rep-card">
            <div class="rep-card-header">
              <div class="panel-title"><h2>Lead Status Distribution</h2></div>
              <span class="status-badge badge-contacted">${filtered.length} leads</span>
            </div>
            <div class="rep-card-body">
              <div class="rep-funnel-grid-2">
                ${LEAD_STATUSES.map(st => {
                  const cnt = filtered.filter(p => p.status === st).length;
                  const pct = filtered.length ? Math.round((cnt / filtered.length) * 100) : 0;
                  const isActive = state.reportFilter.status === st;
                  return `
                    <button type="button" class="rep-funnel-btn ${isActive ? 'active' : ''}" data-rep-quick-status="${st}" title="Click to filter by ${st}">
                      <div class="funnel-meta">
                        <span>${st}</span>
                        <span>${cnt} leads (${pct}%)</span>
                      </div>
                      <div class="funnel-track"><div class="funnel-fill" style="width:${pct}%;background:${statusColors[st]};"></div></div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="panel-card rep-card">
            <div class="rep-card-header">
              <div class="panel-title"><h2>Settlement Status Breakdown</h2></div>
              <span class="status-badge badge-completed">${formatINR(totalPaid)} settled</span>
            </div>
            <div class="rep-card-body">
              <div class="rep-funnel-stack">
                ${settleBuckets.map(b => {
                  const items = filtered.filter(p => p.settlement.settlementStatus === b.key);
                  const amt = items.reduce((s, p) => s + (b.key === 'Unsettled' ? p.settlement.pendingAmount : p.settlement.paidAmount), 0);
                  const pct = filtered.length ? Math.round((items.length / filtered.length) * 100) : 0;
                  const isActive = state.reportFilter.settlement === b.key;
                  return `
                    <button type="button" class="rep-funnel-btn ${isActive ? 'active' : ''}" data-rep-quick-settle="${b.key}" title="Click to filter by ${b.label}">
                      <div class="funnel-meta">
                        <span>${b.label} (${items.length} leads)</span>
                        <span>${formatINR(amt)} (${pct}%)</span>
                      </div>
                      <div class="funnel-track"><div class="funnel-fill" style="width:${pct}%;background:${b.color};"></div></div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="panel-card rep-card rep-table-card">
          <div class="rep-card-header">
            <div class="panel-title"><h2>All Leads Detailed Report Preview (${filtered.length})</h2></div>
            <span class="entity-sub">Click any lead name to inspect full details &amp; history</span>
          </div>
          <div class="table-no-scroll table-compact">
            <table class="data-table rep-table">
              <thead>
                <tr>
                  <th>Lead Name &amp; Phone</th>
                  <th>Category • City</th>
                  <th>Source • Owner</th>
                  <th>Lead Status</th>
                  <th>Deal / Paid / Bal</th>
                  <th>Settlement</th>
                </tr>
              </thead>
              <tbody>
                ${pager.pageItems.length === 0 ? `
                  <tr><td colspan="6" style="text-align:center;padding:28px;color:#64748b;">No leads match the selected report filters.</td></tr>
                ` : pager.pageItems.map(p => {
                  const s = p.settlement;
                  const sBadge = s.settlementStatus === 'Settled' ? 'badge-settled' : s.settlementStatus === 'Partial' ? 'badge-partial' : 'badge-unsettled';
                  return `
                    <tr>
                      <td class="td-primary">
                        <div class="followup-entity">
                          <div class="avatar-circle ${p.color}" style="width:32px;height:32px;font-size:11.5px;">${p.initials}</div>
                          <div class="entity-info">
                            <button type="button" class="lp-name-link" data-open-lead="${p.id}">${p.name}</button>
                            <div class="entity-sub">${p.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:#0f2547;">${p.type.slice(0, -1)} • ${p.city}</div>
                        <div class="entity-sub">${p.createdDate}</div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:#334155;">${p.leadSource}</div>
                        <div class="entity-sub">${p.assignedTo}</div>
                      </td>
                      <td><span class="status-badge ${p.badge}">${p.status}</span></td>
                      <td>
                        <div style="font-weight:700;color:#0f2547;white-space:nowrap;">${formatINR(s.dealValue)}</div>
                        <div class="entity-sub" style="white-space:nowrap;"><span style="color:#15803d;font-weight:600;">Paid ${formatINR(s.paidAmount)}</span> • Bal ${formatINR(s.pendingAmount)}</div>
                      </td>
                      <td>
                        <span class="status-badge ${sBadge}">${s.settlementStatus}</span>
                        ${s.utrNumber ? `<div class="entity-sub">${s.utrNumber}</div>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
          ${renderPaginationBarHTML(pager, state.pagination.reportsPageSize, 'reports')}
        </div>
      </div>
    `;

    const bindFilter = (id, key) => {
      document.getElementById(id)?.addEventListener('change', (e) => {
        state.reportFilter[key] = e.target.value;
        state.pagination.reportsPage = 1;
        renderLeadsReportsView();
      });
    };
    bindFilter('repFilterStatus', 'status');
    bindFilter('repFilterCategory', 'category');
    bindFilter('repFilterSettlement', 'settlement');
    bindFilter('repFilterSource', 'source');
    bindFilter('repFilterFrom', 'fromDate');
    bindFilter('repFilterTo', 'toDate');

    viewDynamic.querySelectorAll('[data-rep-quick-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = btn.getAttribute('data-rep-quick-status');
        state.reportFilter.status = state.reportFilter.status === st ? 'All' : st;
        state.pagination.reportsPage = 1;
        renderLeadsReportsView();
      });
    });

    viewDynamic.querySelectorAll('[data-rep-quick-settle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = btn.getAttribute('data-rep-quick-settle');
        state.reportFilter.settlement = state.reportFilter.settlement === st ? 'All' : st;
        state.pagination.reportsPage = 1;
        renderLeadsReportsView();
      });
    });

    viewDynamic.querySelectorAll('[data-open-lead]').forEach(btn => {
      btn.addEventListener('click', () => openLeadDetailModal(Number(btn.getAttribute('data-open-lead'))));
    });

    document.getElementById('resetReportFiltersBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const f = state.reportFilter;
      const hadFilters = f.status !== 'All' || f.category !== 'All' || f.settlement !== 'All' || f.source !== 'All' || f.fromDate || f.toDate;
      state.reportFilter = { status: 'All', category: 'All', settlement: 'All', source: 'All', fromDate: '', toDate: '' };
      state.pagination.reportsPage = 1;
      renderLeadsReportsView();
      showToast(hadFilters ? 'Report filters reset — showing all leads.' : 'No filters applied — already showing all leads.');
    });

    document.getElementById('genCsvReportBtn')?.addEventListener('click', () => {
      exportLeadsCSV(filtered, `AyushDoc_All_Leads_Report_${todayISO()}.csv`);
    });

    document.getElementById('genExcelReportBtn')?.addEventListener('click', () => {
      exportLeadsExcel(filtered, `AyushDoc_All_Leads_Report_${todayISO()}.xls`);
    });

    document.getElementById('genPdfReportBtn')?.addEventListener('click', () => {
      printLeadsPDFReport(filtered);
    });

    bindPaginationEvents(viewDynamic, 'reports', 'reportsPage', 'reportsPageSize', renderLeadsReportsView);
  }

  // ---- SETTLEMENT MANAGEMENT MODAL ----
  function openSettlementModal(partnerId, opts = {}) {
    const partner = state.partners.find(p => p.id === partnerId);
    if (!partner) return;
    const s = partner.settlement || {};
    const returnToLead = Boolean(opts.returnToLead);
    const currentRepStatus = (s.reportStatus === 'Submitted' || s.settlementStatus === 'Settled') ? 'Submitted' : 'Pending';

    modalContent.classList.remove('modal-wide');
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>📋 Sales Person Report — ${escHtml(partner.name)}</h3>
        <button type="button" class="modal-close" id="closeModalBtn">✕</button>
      </div>

      <form id="settlementForm">
        <div class="form-grid-2">
          <div class="form-group">
            <label>Report Status *</label>
            <select name="reportStatus" required>
              <option value="Submitted" ${currentRepStatus === 'Submitted' ? 'selected' : ''}>Submitted</option>
              <option value="Pending" ${currentRepStatus === 'Pending' ? 'selected' : ''}>Pending</option>
            </select>
          </div>
          <div class="form-group">
            <label>Submission Date *</label>
            <input type="date" name="settledDate" value="${escHtml(s.settledDate || todayISO())}" required />
          </div>
        </div>

        <div class="form-group">
          <label>Remarks / Notes</label>
          <textarea name="notes" rows="4" placeholder="Enter sales person reporting remarks or update...">${escHtml(s.notes || '')}</textarea>
        </div>

        <div class="modal-actions modal-actions-split">
          <div>
            ${returnToLead ? `<button type="button" class="btn btn-outline" id="backToLeadProfileBtn">← Back to Lead Profile</button>` : ''}
          </div>
          <div class="modal-actions-right">
            <button type="button" class="btn btn-outline" id="cancelModalBtn">Close</button>
            <button type="submit" class="btn btn-whatsapp">✓ Save &amp; Submit Report</button>
          </div>
        </div>
      </form>
    `;

    modalBackdrop.style.display = 'flex';
    const closeAndReset = () => { modalContent.classList.remove('modal-wide'); closeModal(); };
    document.getElementById('closeModalBtn').onclick = closeAndReset;
    document.getElementById('cancelModalBtn').onclick = closeAndReset;

    document.getElementById('backToLeadProfileBtn')?.addEventListener('click', () => {
      openLeadDetailModal(partner.id);
    });

    document.getElementById('settlementForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const reportStatus = fd.get('reportStatus')?.toString() === 'Submitted' ? 'Submitted' : 'Pending';
      const dt = fd.get('settledDate')?.toString() || todayISO();
      const notes = fd.get('notes')?.toString().trim() || '';

      partner.settlement = {
        ...partner.settlement,
        reportStatus,
        settlementStatus: reportStatus === 'Submitted' ? 'Settled' : 'Unsettled',
        settledDate: dt,
        notes
      };

      persistState();
      syncPartnerToServer(partner);
      refreshCurrentView();
      window.AyushUserManagement?.logCrmEvent(
        'SALES_REPORT_UPDATED',
        'settlements',
        partner.id,
        `Updated sales report for ${partner.name}: ${reportStatus}${notes ? ' — ' + notes : ''}`
      );
      showToast(`Report ${reportStatus === 'Submitted' ? 'submitted' : 'saved as Pending'} for ${partner.name}!`);
      if (returnToLead) {
        openLeadDetailModal(partner.id);
      } else {
        closeAndReset();
      }
    };
  }

  // ---- SCROLL-WHEEL DATE & TIME PICKER HELPER ----
  function buildDateWheelOptions(currentVal = '') {
    const opts = ['Today', 'Tomorrow'];
    const base = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let i = 2; i <= 15; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      opts.push(`${months[d.getMonth()]} ${d.getDate()}`);
    }
    const existingDay = String(currentVal || '').split(',')[0].trim();
    if (existingDay && existingDay !== 'Completed' && !opts.includes(existingDay)) {
      opts.unshift(existingDay);
    }
    return opts;
  }

  function parseFollowupString(val) {
    const str = String(val || '').trim();
    const m = str.match(/^([^,]+),\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (m) {
      const day = m[1].trim();
      const hour = String(Math.min(12, Math.max(1, Number(m[2])))).padStart(2, '0');
      const rawMin = Math.round((Number(m[3]) || 0) / 5) * 5;
      const minute = String(rawMin >= 60 ? 55 : rawMin).padStart(2, '0');
      const ampm = m[4].toUpperCase();
      return { day, hour, minute, ampm };
    }
    return { day: 'Today', hour: '03', minute: '00', ampm: 'PM' };
  }

  function renderScrollTimePickerHTML(prefix, fieldName, initialValue) {
    const safeVal = initialValue || 'Today, 3:00 PM';
    const dayOpts = buildDateWheelOptions(safeVal);
    const hourOpts = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
    const minOpts = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));
    const ampmOpts = ['AM', 'PM'];

    return `
      <div class="scroll-picker-wrap" id="${prefix}Wrap">
        <input type="hidden" name="${fieldName}" id="${prefix}HiddenInput" value="${safeVal}" />
        <button type="button" class="scroll-picker-trigger" id="${prefix}Trigger">
          <span id="${prefix}TriggerText">📅 ${safeVal}</span>
          <span style="font-size:11.5px;color:#0b57d0;font-weight:700;">🕒 Scroll Time ▾</span>
        </button>
        <div class="scroll-picker-popover" id="${prefix}Popover">
          <div class="wheel-header-row">
            <span>Day / Date</span>
            <span>Hour</span>
            <span>Min</span>
            <span>AM/PM</span>
          </div>
          <div class="wheel-stage">
            <div class="wheel-highlight-band"></div>
            <div class="wheel-col" id="${prefix}DayCol">
              ${dayOpts.map(d => `<div class="wheel-item" data-val="${d}">${d}</div>`).join('')}
            </div>
            <div class="wheel-col" id="${prefix}HourCol">
              ${hourOpts.map(h => `<div class="wheel-item" data-val="${h}">${h}</div>`).join('')}
            </div>
            <div class="wheel-col" id="${prefix}MinCol">
              ${minOpts.map(m => `<div class="wheel-item" data-val="${m}">${m}</div>`).join('')}
            </div>
            <div class="wheel-col" id="${prefix}AmpmCol">
              ${ampmOpts.map(a => `<div class="wheel-item" data-val="${a}">${a}</div>`).join('')}
            </div>
          </div>
          <div class="wheel-footer">
            <span class="wheel-preview-text" id="${prefix}Preview">Selected: ${safeVal}</span>
            <button type="button" class="action-pill-btn pill-blue" id="${prefix}DoneBtn">✓ Set Time</button>
          </div>
        </div>
      </div>
    `;
  }

  function initScrollTimePicker(prefix, initialValue) {
    const trigger = document.getElementById(`${prefix}Trigger`);
    const triggerText = document.getElementById(`${prefix}TriggerText`);
    const popover = document.getElementById(`${prefix}Popover`);
    const hiddenInput = document.getElementById(`${prefix}HiddenInput`);
    const previewEl = document.getElementById(`${prefix}Preview`);
    const doneBtn = document.getElementById(`${prefix}DoneBtn`);

    const cols = {
      day: document.getElementById(`${prefix}DayCol`),
      hour: document.getElementById(`${prefix}HourCol`),
      minute: document.getElementById(`${prefix}MinCol`),
      ampm: document.getElementById(`${prefix}AmpmCol`)
    };
    if (!trigger || !popover || !cols.day) return;

    const ITEM_H = 36;
    const selected = parseFollowupString(initialValue);

    const syncOutput = () => {
      const displayHour = String(Number(selected.hour));
      const formatted = `${selected.day}, ${displayHour}:${selected.minute} ${selected.ampm}`;
      if (hiddenInput) hiddenInput.value = formatted;
      if (triggerText) triggerText.textContent = `📅 ${formatted}`;
      if (previewEl) previewEl.textContent = `Selected: ${formatted}`;
    };

    const setColToValue = (colEl, key, val, instant = false) => {
      const items = Array.from(colEl.querySelectorAll('.wheel-item'));
      let idx = items.findIndex(el => el.getAttribute('data-val') === val);
      if (idx < 0) idx = 0;
      items.forEach((el, i) => el.classList.toggle('selected', i === idx));
      selected[key] = items[idx]?.getAttribute('data-val') || val;
      if (instant) {
        const prevBehavior = colEl.style.scrollBehavior;
        colEl.style.scrollBehavior = 'auto';
        colEl.scrollTop = idx * ITEM_H;
        colEl.style.scrollBehavior = prevBehavior;
      } else {
        colEl.scrollTo({ top: idx * ITEM_H, behavior: 'smooth' });
      }
    };

    Object.entries(cols).forEach(([key, colEl]) => {
      let scrollTimer;
      colEl.addEventListener('scroll', () => {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          const items = Array.from(colEl.querySelectorAll('.wheel-item'));
          const idx = Math.min(items.length - 1, Math.max(0, Math.round(colEl.scrollTop / ITEM_H)));
          items.forEach((el, i) => el.classList.toggle('selected', i === idx));
          const val = items[idx]?.getAttribute('data-val');
          if (val) {
            selected[key] = val;
            syncOutput();
          }
        }, 60);
      });

      colEl.querySelectorAll('.wheel-item').forEach((itemEl) => {
        itemEl.addEventListener('click', () => {
          const val = itemEl.getAttribute('data-val');
          setColToValue(colEl, key, val, false);
          syncOutput();
        });
      });
    });

    const alignAllInstant = () => {
      setColToValue(cols.day, 'day', selected.day, true);
      setColToValue(cols.hour, 'hour', selected.hour, true);
      setColToValue(cols.minute, 'minute', selected.minute, true);
      setColToValue(cols.ampm, 'ampm', selected.ampm, true);
    };

    trigger.addEventListener('click', () => {
      const isOpen = popover.classList.toggle('open');
      trigger.classList.toggle('open', isOpen);
      if (isOpen) {
        requestAnimationFrame(alignAllInstant);
      }
    });

    doneBtn?.addEventListener('click', () => {
      syncOutput();
      popover.classList.remove('open');
      trigger.classList.remove('open');
    });
  }

  function formatDateToFollowupLabel(isoDate, timeLabel) {
    if (!isoDate) return '';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [y, m, d] = isoDate.split('-').map(Number);
    if (!y || !m || !d) return '';
    const chosen = new Date(y, m - 1, d);
    const diffDays = Math.round((chosen.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let dayLabel = `${months[chosen.getMonth()]} ${chosen.getDate()}`;
    if (diffDays === 0) dayLabel = 'Today';
    else if (diffDays === 1) dayLabel = 'Tomorrow';
    return `${dayLabel}, ${timeLabel || '11:00 AM'}`;
  }

  function openQuickFollowupModal(partnerId) {
    const partner = state.partners.find(p => p.id === partnerId);
    if (!partner) return;

    const base = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const addDaysLabel = (days, time) => {
      const d = new Date(base);
      d.setDate(base.getDate() + days);
      return `${months[d.getMonth()]} ${d.getDate()}, ${time}`;
    };

    const presets = [
      { label: 'Today, 5:00 PM', val: 'Today, 5:00 PM' },
      { label: 'Tomorrow, 11:00 AM', val: 'Tomorrow, 11:00 AM' },
      { label: 'Tomorrow, 3:00 PM', val: 'Tomorrow, 3:00 PM' },
      { label: addDaysLabel(2, '11:00 AM'), val: addDaysLabel(2, '11:00 AM') },
      { label: addDaysLabel(7, '10:00 AM'), val: addDaysLabel(7, '10:00 AM') },
      { label: '✓ Completed', val: 'Completed' }
    ];

    const timeChoices = [
      '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
      '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
    ];

    const tomorrowISO = (() => {
      const t = new Date(base);
      t.setDate(base.getDate() + 1);
      return t.toISOString().slice(0, 10);
    })();

    modalContent.classList.remove('modal-wide');
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>📅 Fix Next Follow-up — ${partner.name}</h3>
        <button type="button" class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <div class="entity-sub" style="margin:-8px 0 14px;">
        ${partner.specialty} • ${partner.city} • Current: <strong>${partner.followup || 'Not set'}</strong>
      </div>
      <form id="quickFollowupForm">
        <div class="form-group">
          <label>Quick Schedule Presets (1-Click)</label>
          <div class="fu-preset-grid">
            ${presets.map(pr => `
              <button type="button" class="fu-preset-btn ${partner.followup === pr.val ? 'active' : ''}" data-fu-preset="${pr.val}">
                ${pr.label}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="quickFuCalDate">Pick Calendar Date</label>
            <input type="date" id="quickFuCalDate" value="${tomorrowISO}" />
          </div>
          <div class="form-group">
            <label for="quickFuCalTime">Pick Time</label>
            <select id="quickFuCalTime">
              ${timeChoices.map(t => `<option value="${t}" ${t === '11:00 AM' ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Selected Follow-up Date &amp; Time (or Scroll Wheel)</label>
          ${renderScrollTimePickerHTML('quickFuPicker', 'followup', partner.followup === 'Completed' ? 'Tomorrow, 11:00 AM' : partner.followup)}
        </div>
        <div class="form-group">
          <label for="quickFuNote">Follow-up Note (Optional)</label>
          <input type="text" id="quickFuNote" placeholder="e.g. Call back to confirm onboarding docs..." autocomplete="off" />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <button type="submit" class="btn btn-primary" id="saveQuickFuBtn">✓ Save Follow-up Date</button>
        </div>
      </form>
    `;
    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    const hiddenInput = document.getElementById('quickFuPickerHiddenInput');
    const triggerText = document.getElementById('quickFuPickerTriggerText');
    const previewEl = document.getElementById('quickFuPickerPreview');
    const initialVal = partner.followup || 'Tomorrow, 11:00 AM';
    if (hiddenInput) hiddenInput.value = initialVal;
    if (triggerText) triggerText.textContent = `📅 ${initialVal}`;
    if (previewEl) previewEl.textContent = `Selected: ${initialVal}`;

    initScrollTimePicker('quickFuPicker', partner.followup === 'Completed' ? 'Tomorrow, 11:00 AM' : partner.followup);

    const applyFollowupValue = (val) => {
      if (hiddenInput) hiddenInput.value = val;
      if (triggerText) triggerText.textContent = val === 'Completed' ? '✓ Completed' : `📅 ${val}`;
      if (previewEl) previewEl.textContent = `Selected: ${val}`;
      modalContent.querySelectorAll('[data-fu-preset]').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-fu-preset') === val);
      });
    };

    modalContent.querySelectorAll('[data-fu-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        applyFollowupValue(btn.getAttribute('data-fu-preset'));
      });
    });

    const calDateEl = document.getElementById('quickFuCalDate');
    const calTimeEl = document.getElementById('quickFuCalTime');
    const syncFromCal = () => {
      const formatted = formatDateToFollowupLabel(calDateEl?.value, calTimeEl?.value);
      if (formatted) applyFollowupValue(formatted);
    };
    calDateEl?.addEventListener('change', syncFromCal);
    calTimeEl?.addEventListener('change', syncFromCal);

    document.getElementById('quickFollowupForm').onsubmit = (e) => {
      e.preventDefault();
      const newFollowup = (hiddenInput?.value || '').trim() || 'Tomorrow, 11:00 AM';
      const note = (document.getElementById('quickFuNote')?.value || '').trim();
      const prevFollowup = partner.followup;
      partner.followup = newFollowup;
      if (!Array.isArray(partner.statusHistory)) partner.statusHistory = [];
      partner.statusHistory.unshift({
        status: partner.status,
        date: todayISO(),
        note: note || `Follow-up updated from "${prevFollowup || 'Not set'}" to "${newFollowup}"`
      });
      persistState();
      syncPartnerToServer(partner);
      closeModal();
      refreshCurrentView();
      showToast(`📅 Follow-up for ${partner.name} set to ${newFollowup}`);
    };
  }

  // ---- LEAD DETAILS & STATUS TIMELINE MODAL ----
  function openLeadDetailModal(partnerId) {
    const partner = state.partners.find(p => p.id === partnerId);
    if (!partner) return;
    const s = partner.settlement;

    modalContent.classList.add('modal-wide');
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>📋 Lead Profile &amp; Status History — ${partner.name}</h3>
        <button type="button" class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="leadDetailForm">
        <div class="form-grid-2">
          <div class="form-group">
            <label>Lead Status</label>
            <select name="status" id="leadDetailStatusSel">
              ${LEAD_STATUSES.map(st => `<option value="${st}" ${partner.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Assigned Executive</label>
            <input type="text" name="assignedTo" value="${partner.assignedTo}" placeholder="Enter executive name" autocomplete="off" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>Lead Source</label>
            <input type="text" name="leadSource" value="${partner.leadSource}" placeholder="Enter lead source" autocomplete="off" />
          </div>
          <div class="form-group">
            <label>Next Follow-up</label>
            ${renderScrollTimePickerHTML('leadFuPicker', 'followup', partner.followup)}
          </div>
        </div>
        <div class="form-group">
          <label>Status Update Note (Optional)</label>
          <input type="text" name="statusNote" placeholder="e.g. Doctor confirmed onboarding fee transfer" />
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin:10px 0;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:12px;font-weight:700;color:#64748b;">SETTLEMENT SUMMARY</div>
            <div style="font-size:14px;font-weight:800;color:#0f2547;margin-top:2px;">
              Paid ${formatINR(s.paidAmount)} / ${formatINR(s.dealValue)}
              <span class="entity-sub">(${s.settlementStatus} • Bal ${formatINR(s.pendingAmount)})</span>
            </div>
          </div>
          <button type="button" class="action-pill-btn pill-green" id="jumpToSettleFromLeadBtn">💳 Manage Settlement</button>
        </div>

        <div style="margin-top:10px;">
          <div style="font-size:12.5px;font-weight:700;color:#334155;">Status Change Timeline (${partner.statusHistory.length})</div>
          <div class="timeline-list">
            ${partner.statusHistory.map(h => `
              <div class="timeline-item">
                <div style="font-size:13px;font-weight:700;color:#0f2547;">${h.status} <span class="entity-sub">• ${h.date}</span></div>
                <div class="entity-sub">${h.note || ''}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Close</button>
          <button type="submit" class="btn btn-primary">Save Lead Changes</button>
        </div>
      </form>
    `;

    modalBackdrop.style.display = 'flex';
    initScrollTimePicker('leadFuPicker', partner.followup);
    const closeAndReset = () => { modalContent.classList.remove('modal-wide'); closeModal(); };
    document.getElementById('closeModalBtn').onclick = closeAndReset;
    document.getElementById('cancelModalBtn').onclick = closeAndReset;

    const saveLeadFormValues = () => {
      const formEl = document.getElementById('leadDetailForm');
      if (!formEl) return false;
      const fd = new FormData(formEl);
      const newStatus = fd.get('status').toString();
      const note = fd.get('statusNote').toString().trim();
      const newAssigned = fd.get('assignedTo').toString().trim() || partner.assignedTo;
      const newSource = fd.get('leadSource').toString().trim() || partner.leadSource;
      const newFollowup = fd.get('followup').toString().trim() || partner.followup;

      const changed = (
        newStatus !== partner.status ||
        Boolean(note) ||
        newAssigned !== partner.assignedTo ||
        newSource !== partner.leadSource ||
        newFollowup !== partner.followup
      );

      partner.assignedTo = newAssigned;
      partner.leadSource = newSource;
      partner.followup = newFollowup;

      if (newStatus !== partner.status || note) {
        updateLeadStatus(partner.id, newStatus, note || `Status updated to ${newStatus}`, true);
      } else if (changed) {
        persistState();
        syncPartnerToServer(partner);
      }
      if (changed) {
        refreshCurrentView();
        window.AyushUserManagement?.logCrmEvent(
          'LEAD_ASSIGNED',
          'leads',
          partner.id,
          `Updated lead ${partner.name}: status=${partner.status}, assignedTo=${partner.assignedTo}`
        );
      }
      return changed;
    };

    document.getElementById('jumpToSettleFromLeadBtn')?.addEventListener('click', () => {
      saveLeadFormValues();
      openSettlementModal(partner.id, { returnToLead: true });
    });

    document.getElementById('leadDetailForm').onsubmit = (e) => {
      e.preventDefault();
      saveLeadFormValues();
      closeAndReset();
      showToast(`Saved updates for ${partner.name}`);
    };
  }

  // ---- PAGINATED FOLLOW-UPS VIEW ----
  function renderFollowupsView() {
    const pager = paginateArray(state.partners, state.pagination.followupsPage, state.pagination.followupsPageSize);
    state.pagination.followupsPage = pager.currentPage;

    viewDynamic.innerHTML = `
      <div class="panel-card">
        <div class="panel-header">
          <div class="panel-title"><h2>All Scheduled Follow-ups (${state.partners.length})</h2></div>
          <button class="btn btn-primary" id="inlineNewFollowupBtn">+ Schedule Follow-up</button>
        </div>
        <div class="table-no-scroll table-compact">
          <table class="data-table">
            <thead>
              <tr>
                <th>Partner / Lead</th>
                <th>Specialty • City</th>
                <th>Follow-up Schedule</th>
                <th>Status</th>
                <th>Quick Action</th>
              </tr>
            </thead>
            <tbody>
              ${pager.pageItems.map(p => `
                <tr>
                  <td data-label="Partner / Lead" class="td-primary">
                    <div class="followup-entity">
                      <div class="avatar-circle ${p.color}">${p.initials}</div>
                      <div class="entity-info">
                        <div class="entity-name">${p.name}</div>
                        <div class="entity-sub">${p.type.slice(0, -1)} • ${p.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td data-label="Specialty • City">${p.specialty} • ${p.city}</td>
                  <td data-label="Follow-up Schedule" style="white-space:nowrap;">
                    <button type="button" class="fu-inline-edit-btn" data-edit-followup="${p.id}" title="Click to fix / schedule follow-up date">
                      <span>📅 ${p.followup}</span>
                    </button>
                  </td>
                  <td data-label="Status"><span class="status-badge ${p.badge}">${p.status}</span></td>
                  <td data-label="Quick Action" class="td-action">
                    <div class="followup-actions">
                      <button type="button" class="wa-action-btn" data-wa="${p.name}" data-wa-phone="${p.phone}">
                        ${waSvgIcon}
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBarHTML(pager, state.pagination.followupsPageSize, 'followups')}
      </div>
    `;

    document.getElementById('inlineNewFollowupBtn')?.addEventListener('click', openNewFollowupModal);
    bindPaginationEvents(viewDynamic, 'followups', 'followupsPage', 'followupsPageSize', renderFollowupsView);
  }

  // ---- 1. WHATSAPP CAMPAIGNS VIEW (Simplified Templates & Sent Campaigns) ----
  async function renderCampaignsView(filterSegment = 'All', requestedTab) {
    if (requestedTab) state.campaignsTab = requestedTab;
    const activeTab = state.campaignsTab || 'templates';

    const filteredCampaigns = filterSegment === 'All'
      ? state.campaigns
      : state.campaigns.filter(c => c.segment.toLowerCase().includes(filterSegment.toLowerCase()));

    const pager = paginateArray(filteredCampaigns, state.pagination.campaignsPage, state.pagination.campaignsPageSize);
    state.pagination.campaignsPage = pager.currentPage;

    const segPillClass = (seg) => {
      const s = String(seg || '').toLowerCase();
      if (s.includes('clinic')) return 'wa-seg-clinics';
      if (s.includes('hosp')) return 'wa-seg-hospitals';
      return 'wa-seg-doctors';
    };

    const cleanPreviewText = (txt) => String(txt || '')
      .replace(/\{\{1\}\}/g, '[Name]')
      .replace(/\{\{2\}\}/g, '[Details]')
      .replace(/\{\{3\}\}/g, '[Ref]')
      .replace(/\s+/g, ' ')
      .trim();

    let dbTemplates = [];
    try {
      const res = await fetchJson('/api/settings/templates');
      if (res && Array.isArray(res.templates) && res.templates.length > 0) {
        dbTemplates = res.templates.map(t => {
          let seg = 'Doctors';
          const n = (t.name || '').toLowerCase();
          if (n.includes('clinic')) seg = 'Clinics';
          else if (n.includes('hosp')) seg = 'Hospitals';
          return {
            name: (t.header_text && t.header_text.trim()) || t.name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
            segment: seg,
            preview: cleanPreviewText(t.body),
            body: t.body
          };
        });
      }
    } catch (_) {}

    const defaultTemplates = [
      {
        name: 'Doctor Onboarding Invite',
        segment: 'Doctors',
        preview: 'Join AyushDoc+ Partner Network to digitize appointments & prescriptions.',
        body: 'Namaste Doctor, join AyushDoc+ Partner Network to digitize appointments & prescriptions. Reply YES for instant onboarding.'
      },
      {
        name: 'Clinic Partnership Outreach',
        segment: 'Clinics',
        preview: 'List your Ayurveda/Siddha clinic on AyushDoc+ and grow patient bookings.',
        body: 'Greetings, list your Ayurveda/Siddha clinic on AyushDoc+ and grow patient bookings. Reply YES for quick setup.'
      },
      {
        name: 'Hospital Collaboration Drive',
        segment: 'Hospitals',
        preview: 'Partner with AyushDoc+ for integrated IPD/OPD referrals.',
        body: 'Dear Hospital Management, partner with AyushDoc+ for integrated IPD/OPD referrals. Reply DEMO to schedule a walkthrough.'
      }
    ];

    const templates = dbTemplates.length > 0 ? dbTemplates : defaultTemplates;

    const renderTemplateTableRows = (list) => {
      if (list.length === 0) {
        return `
          <tr>
            <td colspan="4" style="text-align:center;padding:24px;color:#64748b;">
              No message templates found.
            </td>
          </tr>
        `;
      }
      return list.map(t => `
        <tr>
          <td data-label="Template Name" class="td-primary" style="white-space:nowrap;">
            <strong>${escHtml(t.name)}</strong>
          </td>
          <td data-label="Audience" style="white-space:nowrap;">
            <span class="wa-seg-pill ${segPillClass(t.segment)}">${escHtml(t.segment)}</span>
          </td>
          <td data-label="Message Preview">
            <div class="wa-tpl-preview-cell" title="${escHtml(t.preview)}">${escHtml(t.preview)}</div>
          </td>
          <td data-label="Action" class="td-action" style="white-space:nowrap;text-align:right;">
            <button type="button" class="wa-action-btn use-template-btn" data-tpl-idx="${t._origIdx}">
              ${waSvgIcon}
              <span>Use Template</span>
            </button>
          </td>
        </tr>
      `).join('');
    };

    const indexedTemplates = templates.map((t, i) => ({ ...t, _origIdx: i }));

    viewDynamic.innerHTML = `
      <div class="settings-tabs-bar">
        <div class="filter-tabs" id="waCampaignPageTabs">
          <button type="button" class="filter-tab ${activeTab === 'templates' ? 'active' : ''}" data-camp-tab="templates">Message Templates (<span id="waTplCountBadge">${templates.length}</span>)</button>
          <button type="button" class="filter-tab ${activeTab === 'history' ? 'active' : ''}" data-camp-tab="history">Sent Campaigns (${state.campaigns.length})</button>
        </div>
        <button type="button" class="btn btn-whatsapp" id="inlineLaunchCampaignBtn">+ New Broadcast</button>
      </div>

      ${activeTab === 'templates' ? `
        <div class="panel-card">
          <div class="wa-tpl-toolbar" style="margin-bottom:14px;">
            <div class="filter-tabs" id="waTplAudienceTabs">
              ${['All', 'Doctors', 'Clinics', 'Hospitals'].map(seg => `
                <button type="button" class="filter-tab ${seg === 'All' ? 'active' : ''}" data-tpl-seg="${seg}">${seg}</button>
              `).join('')}
            </div>
            <input type="text" id="waTplSearchInput" class="wa-tpl-search" placeholder="Search templates..." />
          </div>
          <div class="table-no-scroll table-compact">
            <table class="data-table wa-tpl-table">
              <thead>
                <tr>
                  <th style="width:24%;">Template Name</th>
                  <th style="width:110px;">Audience</th>
                  <th>Message Preview</th>
                  <th style="width:140px;text-align:right;">Action</th>
                </tr>
              </thead>
              <tbody id="waQuickTplTbody">
                ${renderTemplateTableRows(indexedTemplates)}
              </tbody>
            </table>
          </div>
        </div>
      ` : `
        <div class="panel-card">
          <div class="panel-header broadcast-toolbar">
            <div class="filter-tabs" id="campaignSegmentTabs">
              ${['All', 'Doctors', 'Clinics', 'Hospitals'].map(seg => {
                const count = seg === 'All'
                  ? state.campaigns.length
                  : state.campaigns.filter(c => c.segment.toLowerCase().includes(seg.toLowerCase())).length;
                return `
                  <button class="filter-tab ${filterSegment === seg ? 'active' : ''}" data-seg="${seg}">
                    ${seg === 'All' ? `All (${count})` : `${seg} (${count})`}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <div class="table-no-scroll table-compact">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Audience</th>
                  <th>Date</th>
                  <th>Sent</th>
                  <th>Status</th>
                  <th style="text-align:right;">Action</th>
                </tr>
              </thead>
              <tbody>
                ${pager.pageItems.length === 0 ? `
                  <tr>
                    <td colspan="6" style="text-align:center;padding:28px;color:#64748b;">
                      No campaigns sent yet. Pick a template or click <strong>+ New Broadcast</strong> to launch your first campaign.
                    </td>
                  </tr>
                ` : pager.pageItems.map(c => `
                  <tr>
                    <td data-label="Campaign" class="td-primary"><strong>${c.title}</strong></td>
                    <td data-label="Audience"><span class="wa-seg-pill ${segPillClass(c.segment)}">${c.segment}</span></td>
                    <td data-label="Date" style="white-space:nowrap;">${c.date}</td>
                    <td data-label="Sent" style="white-space:nowrap;"><strong>${c.sent.toLocaleString()}</strong></td>
                    <td data-label="Status"><span class="status-badge badge-completed">${c.status}</span></td>
                    <td data-label="Action" class="td-action" style="text-align:right;">
                      <button type="button" class="wa-action-btn clone-campaign-btn" data-title="${c.title}" data-seg="${c.segment}">
                        ${waSvgIcon}
                        <span>Send Again</span>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${renderPaginationBarHTML(pager, state.pagination.campaignsPageSize, 'campaigns')}
        </div>
      `}
    `;

    viewDynamic.querySelectorAll('#waCampaignPageTabs [data-camp-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        renderCampaignsView(filterSegment, tab.getAttribute('data-camp-tab'));
      });
    });

    document.getElementById('inlineLaunchCampaignBtn')?.addEventListener('click', () => openWaCampaignModal());

    let activeTplSeg = 'All';
    const tplTbody = document.getElementById('waQuickTplTbody');
    const tplCountBadge = document.getElementById('waTplCountBadge');
    const tplSearchInput = document.getElementById('waTplSearchInput');

    const applyTemplateFilter = () => {
      const q = (tplSearchInput?.value || '').trim().toLowerCase();
      const filteredTpls = indexedTemplates.filter(t => {
        const matchSeg = activeTplSeg === 'All' || t.segment.toLowerCase() === activeTplSeg.toLowerCase();
        const matchQ = !q
          || t.name.toLowerCase().includes(q)
          || t.preview.toLowerCase().includes(q)
          || t.segment.toLowerCase().includes(q);
        return matchSeg && matchQ;
      });
      if (tplTbody) tplTbody.innerHTML = renderTemplateTableRows(filteredTpls);
      if (tplCountBadge) tplCountBadge.textContent = filteredTpls.length;
    };

    tplSearchInput?.addEventListener('input', applyTemplateFilter);

    viewDynamic.querySelectorAll('#waTplAudienceTabs .filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        viewDynamic.querySelectorAll('#waTplAudienceTabs .filter-tab').forEach(b => b.classList.remove('active'));
        tab.classList.add('active');
        activeTplSeg = tab.getAttribute('data-tpl-seg') || 'All';
        applyTemplateFilter();
      });
    });

    tplTbody?.addEventListener('click', (e) => {
      const useBtn = e.target.closest('.use-template-btn');
      if (useBtn) {
        const t = templates[Number(useBtn.getAttribute('data-tpl-idx'))];
        if (t) openWaCampaignModal(t.name, t.segment, t.body);
      }
    });

    viewDynamic.querySelectorAll('.clone-campaign-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-title');
        const seg = btn.getAttribute('data-seg');
        openWaCampaignModal(`${title} (Follow-up)`, seg);
      });
    });

    viewDynamic.querySelectorAll('#campaignSegmentTabs .filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.pagination.campaignsPage = 1;
        renderCampaignsView(tab.getAttribute('data-seg'), 'history');
      });
    });

    bindPaginationEvents(viewDynamic, 'campaigns', 'campaignsPage', 'campaignsPageSize', () => {
      renderCampaignsView(filterSegment, 'history');
    });
  }

  // ---- 2. CAMPAIGN & UPLOADED LEADS REPORTS VIEW (Dynamic Funnel + Audience Share Donut + Breakdown) ----
  function renderReportsView() {
    if (!state.reportsMode) {
      state.reportsMode = state.partners.length > 0 ? 'leads' : 'campaigns';
    }
    // Auto-switch to Leads Analytics when user has uploaded/assigned leads and 0 campaigns
    if (state.reportsMode === 'campaigns' && state.campaigns.length === 0 && state.partners.length > 0 && !state.reportsModeUserSelected) {
      state.reportsMode = 'leads';
    }

    const mode = state.reportsMode;
    const segPillClass = (seg) => {
      const s = String(seg || '').toLowerCase();
      if (s.includes('clinic')) return 'wa-seg-clinics';
      if (s.includes('hosp')) return 'wa-seg-hospitals';
      return 'wa-seg-doctors';
    };

    const segDefs = [
      { key: 'Doctors', color: '#2563eb' },
      { key: 'Clinics', color: '#16a34a' },
      { key: 'Hospitals', color: '#7c3aed' }
    ];
    const radius = 62;
    const circumference = 2 * Math.PI * radius;
    const chartTop = 26;
    const chartBottom = 154;
    const maxH = chartBottom - chartTop;

    const modeTabsHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:4px;">
        <div class="filter-tabs">
          <button type="button" class="filter-tab ${mode === 'leads' ? 'active' : ''}" data-rep-mode="leads">
            📊 Uploaded Leads Analytics (${state.partners.length})
          </button>
          <button type="button" class="filter-tab ${mode === 'campaigns' ? 'active' : ''}" data-rep-mode="campaigns">
            💬 WhatsApp Campaigns (${state.campaigns.length})
          </button>
        </div>
        <div style="font-size:12px;color:#64748b;">
          ${mode === 'leads'
            ? 'Live metrics synced automatically from uploaded &amp; assigned leads'
            : 'Metrics from launched WhatsApp broadcast campaigns'}
        </div>
      </div>
    `;

    if (mode === 'leads') {
      const leads = state.partners || [];
      const totalLeads = leads.length;
      const isContacted = (p) => ['Contacted', 'Interested', 'Meeting', 'Onboarded'].includes(p.status);
      const isInterested = (p) => ['Interested', 'Meeting', 'Onboarded'].includes(p.status);
      const isOnboarded = (p) => p.status === 'Onboarded';
      const isReported = (p) => p.settlement?.reportStatus === 'Submitted' || p.settlement?.settlementStatus === 'Settled';

      const totalContacted = leads.filter(isContacted).length;
      const totalInterested = leads.filter(isInterested).length;
      const totalOnboarded = leads.filter(isOnboarded).length;
      const totalReported = leads.filter(isReported).length;

      const contactedPct = totalLeads ? ((totalContacted / totalLeads) * 100).toFixed(1) : '0.0';
      const interestedPct = totalLeads ? ((totalInterested / totalLeads) * 100).toFixed(1) : '0.0';
      const onboardedPct = totalLeads ? ((totalOnboarded / totalLeads) * 100).toFixed(1) : '0.0';

      const maxVal = Math.max(1, totalLeads);
      const bars = [
        { label: 'Uploaded', sub: totalLeads ? '100%' : '0.0%', val: totalLeads, color: '#2563eb', x: 48 },
        { label: 'Contacted', sub: `${contactedPct}%`, val: totalContacted, color: '#0d9488', x: 146 },
        { label: 'Interested', sub: `${interestedPct}%`, val: totalInterested, color: '#16a34a', x: 244 },
        { label: 'Onboarded', sub: `${onboardedPct}%`, val: totalOnboarded, color: '#f59e0b', x: 342 }
      ].map(b => {
        const h = b.val === 0 ? 4 : Math.max(12, Math.round((b.val / maxVal) * maxH));
        return { ...b, h, y: chartBottom - h };
      });

      const segTotals = segDefs.map(sd => {
        const list = leads.filter(p => String(p.type || '').toLowerCase() === sd.key.toLowerCase());
        const count = list.length;
        const onboarded = list.filter(isOnboarded).length;
        const share = totalLeads ? Math.round((count / totalLeads) * 100) : 0;
        const oRate = count ? ((onboarded / count) * 100).toFixed(1) : '0.0';
        return { ...sd, count, onboarded, share, oRate };
      });
      let offsetAcc = 0;
      const donutSegments = segTotals.map(st => {
        const len = totalLeads ? (st.count / totalLeads) * circumference : 0;
        const seg = { ...st, dash: `${len.toFixed(1)} ${(circumference - len).toFixed(1)}`, offset: (-offsetAcc).toFixed(1) };
        offsetAcc += len;
        return seg;
      });

      // Group uploaded leads by Upload Batch / Source + Category
      const groupMap = new Map();
      leads.forEach(p => {
        const batchLabel = (p.uploadBatch || p.leadSource || 'Uploaded Leads').trim();
        const cat = p.type || 'Doctors';
        const key = `${batchLabel}|||${cat}`;
        if (!groupMap.has(key)) {
          groupMap.set(key, { batch: batchLabel, segment: cat, total: 0, contacted: 0, interested: 0, onboarded: 0, reported: 0 });
        }
        const g = groupMap.get(key);
        g.total += 1;
        if (isContacted(p)) g.contacted += 1;
        if (isInterested(p)) g.interested += 1;
        if (isOnboarded(p)) g.onboarded += 1;
        if (isReported(p)) g.reported += 1;
      });
      const breakdownRows = Array.from(groupMap.values()).sort((a, b) => b.total - a.total);
      const pager = paginateArray(breakdownRows, state.pagination.campaignsPage, state.pagination.campaignsPageSize);
      state.pagination.campaignsPage = pager.currentPage;

      viewDynamic.innerHTML = `
        ${modeTabsHTML}
        <div class="kpi-grid">
          <div class="kpi-card kpi-blue">
            <div class="kpi-details">
              <div class="kpi-title">Uploaded Leads</div>
              <div class="kpi-value">${totalLeads.toLocaleString()}</div>
              <div class="kpi-trend"><span class="trend-sub">${breakdownRows.length} audience groups</span></div>
            </div>
          </div>
          <div class="kpi-card kpi-green">
            <div class="kpi-details">
              <div class="kpi-title">Contacted</div>
              <div class="kpi-value">${contactedPct}%</div>
              <div class="kpi-trend"><span class="trend-sub">${totalContacted.toLocaleString()} reached</span></div>
            </div>
          </div>
          <div class="kpi-card kpi-orange">
            <div class="kpi-details">
              <div class="kpi-title">Interested / Meeting</div>
              <div class="kpi-value">${interestedPct}%</div>
              <div class="kpi-trend"><span class="trend-sub">${totalInterested.toLocaleString()} active prospects</span></div>
            </div>
          </div>
          <div class="kpi-card kpi-purple">
            <div class="kpi-details">
              <div class="kpi-title">Onboarded</div>
              <div class="kpi-value">${totalOnboarded.toLocaleString()}</div>
              <div class="kpi-trend"><span class="trend-up">${onboardedPct}%</span> <span class="trend-sub">${totalReported} reports submitted</span></div>
            </div>
          </div>
        </div>

        <div class="rep-charts-grid">
          <div class="panel-card">
            <div class="panel-header" style="margin-bottom:8px;">
              <div class="panel-title"><h2>Lead Funnel Overview</h2></div>
            </div>
            <svg viewBox="0 0 440 198" class="rep-bar-svg">
              <g stroke="#eef2f7" stroke-width="1">
                <line x1="20" y1="26" x2="420" y2="26" />
                <line x1="20" y1="69" x2="420" y2="69" />
                <line x1="20" y1="112" x2="420" y2="112" />
                <line x1="20" y1="154" x2="420" y2="154" stroke="#cbd5e1" />
              </g>
              ${bars.map(b => `
                <g>
                  <rect x="${b.x}" y="${b.y}" width="52" height="${b.h}" rx="8" fill="${b.color}" opacity="0.92" />
                  <text x="${b.x + 26}" y="${b.y - 8}" text-anchor="middle" fill="#0f2547" font-size="12" font-weight="800">${b.val.toLocaleString()}</text>
                  <text x="${b.x + 26}" y="173" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">${b.label}</text>
                  <text x="${b.x + 26}" y="189" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">${b.sub}</text>
                </g>
              `).join('')}
            </svg>
          </div>

          <div class="panel-card">
            <div class="panel-header" style="margin-bottom:8px;">
              <div class="panel-title"><h2>Audience Share</h2></div>
            </div>
            <div class="rep-donut-layout">
              <svg viewBox="0 0 160 160" class="rep-donut-svg">
                <circle cx="80" cy="80" r="${radius}" fill="none" stroke="#eef2f7" stroke-width="18" />
                <g transform="rotate(-90 80 80)">
                  ${donutSegments.map(seg => `
                    <circle cx="80" cy="80" r="${radius}" fill="none" stroke="${seg.color}" stroke-width="18"
                      stroke-dasharray="${seg.dash}" stroke-dashoffset="${seg.offset}" />
                  `).join('')}
                </g>
                <text x="80" y="76" text-anchor="middle" fill="#0f2547" font-size="19" font-weight="800">${totalLeads.toLocaleString()}</text>
                <text x="80" y="94" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">Total Leads</text>
              </svg>
              <div class="rep-donut-legend">
                ${segTotals.map(st => `
                  <div class="rep-legend-row">
                    <div class="rep-legend-left">
                      <span class="rep-legend-dot" style="background:${st.color};"></span>
                      <span>${st.key}</span>
                    </div>
                    <div class="rep-legend-right">
                      <div>${st.share}% <span style="font-weight:500;color:#64748b;">(${st.count})</span></div>
                      <div class="rep-legend-sub">${st.oRate}% onboarded</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-header">
            <div class="panel-title"><h2>Uploaded Leads Breakdown (${breakdownRows.length})</h2></div>
            <button type="button" class="btn btn-outline" id="exportReportCsvBtn">📥 Export CSV</button>
          </div>
          <div class="table-no-scroll table-compact">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Batch / Source</th>
                  <th>Audience</th>
                  <th>Uploaded</th>
                  <th>Contacted</th>
                  <th>Interested / Meeting</th>
                  <th>Onboarded</th>
                </tr>
              </thead>
              <tbody>
                ${pager.pageItems.length === 0 ? `
                  <tr>
                    <td colspan="6" style="text-align:center;padding:32px;color:#64748b;">
                      No leads uploaded or assigned yet. Once Admin uploads and assigns leads, the funnel and breakdown will appear automatically here.
                    </td>
                  </tr>
                ` : pager.pageItems.map(g => {
                  const cRate = g.total ? Math.round((g.contacted / g.total) * 100) : 0;
                  const iRate = g.total ? Math.round((g.interested / g.total) * 100) : 0;
                  const oRate = g.total ? ((g.onboarded / g.total) * 100).toFixed(1) : '0.0';
                  return `
                    <tr>
                      <td data-label="Batch / Source" class="td-primary"><strong>${escHtml(g.batch)}</strong></td>
                      <td data-label="Audience"><span class="wa-seg-pill ${segPillClass(g.segment)}">${escHtml(g.segment)}</span></td>
                      <td data-label="Uploaded"><strong>${g.total.toLocaleString()}</strong></td>
                      <td data-label="Contacted">${g.contacted.toLocaleString()} <span class="entity-sub">(${cRate}%)</span></td>
                      <td data-label="Interested / Meeting">${g.interested.toLocaleString()} <span class="entity-sub">(${iRate}%)</span></td>
                      <td data-label="Onboarded"><strong style="color:#15803d;">${g.onboarded.toLocaleString()}</strong> <span class="entity-sub">(${oRate}%)</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
          ${renderPaginationBarHTML(pager, state.pagination.campaignsPageSize, 'campaigns')}
        </div>
      `;

      viewDynamic.querySelectorAll('[data-rep-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.reportsMode = btn.getAttribute('data-rep-mode');
          state.reportsModeUserSelected = true;
          state.pagination.campaignsPage = 1;
          renderReportsView();
        });
      });

      document.getElementById('exportReportCsvBtn')?.addEventListener('click', () => {
        if (breakdownRows.length === 0) {
          showToast('No uploaded leads to export yet.');
          return;
        }
        const headers = ['Batch / Source,Audience,Uploaded,Contacted,Interested / Meeting,Onboarded,Reports Submitted'];
        const rows = breakdownRows.map(g =>
          `"${g.batch}","${g.segment}",${g.total},${g.contacted},${g.interested},${g.onboarded},${g.reported}`
        );
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
        const link = document.createElement('a');
        link.setAttribute('href', encodeURI(csvContent));
        link.setAttribute('download', `AyushDoc_Leads_Funnel_Report_${todayISO()}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast('Exported Leads Funnel Report CSV!');
      });

      bindPaginationEvents(viewDynamic, 'campaigns', 'campaignsPage', 'campaignsPageSize', renderReportsView);
      return;
    }

    const pager = paginateArray(state.campaigns, state.pagination.campaignsPage, state.pagination.campaignsPageSize);
    state.pagination.campaignsPage = pager.currentPage;

    const totalSent = state.campaigns.reduce((acc, c) => acc + c.sent, 0);
    const totalDelivered = state.campaigns.reduce((acc, c) => acc + c.delivered, 0);
    const totalRead = state.campaigns.reduce((acc, c) => acc + c.read, 0);
    const totalReplied = state.campaigns.reduce((acc, c) => acc + c.replied, 0);

    const delivPct = totalSent ? ((totalDelivered / totalSent) * 100).toFixed(1) : '0.0';
    const readPct = totalDelivered ? ((totalRead / totalDelivered) * 100).toFixed(1) : '0.0';
    const replyPct = totalRead ? ((totalReplied / totalRead) * 100).toFixed(1) : '0.0';

    // Vertical column chart geometry
    const maxVal = Math.max(1, totalSent);
    const bars = [
      { label: 'Sent', sub: totalSent ? '100%' : '0.0%', val: totalSent, color: '#2563eb', x: 48 },
      { label: 'Delivered', sub: `${delivPct}%`, val: totalDelivered, color: '#0d9488', x: 146 },
      { label: 'Read', sub: `${readPct}%`, val: totalRead, color: '#16a34a', x: 244 },
      { label: 'Replied', sub: `${replyPct}%`, val: totalReplied, color: '#f59e0b', x: 342 }
    ].map(b => {
      const h = b.val === 0 ? 4 : Math.max(10, Math.round((b.val / maxVal) * maxH));
      return { ...b, h, y: chartBottom - h };
    });

    // Dynamic Audience Share Donut Ring geometry
    const segTotals = segDefs.map(sd => {
      const list = state.campaigns.filter(c => c.segment.toLowerCase().includes(sd.key.toLowerCase()));
      const sent = list.reduce((s, c) => s + c.sent, 0);
      const read = list.reduce((s, c) => s + c.read, 0);
      const replied = list.reduce((s, c) => s + c.replied, 0);
      const share = totalSent ? Math.round((sent / totalSent) * 100) : 0;
      const rRate = read ? ((replied / read) * 100).toFixed(1) : '0.0';
      return { ...sd, sent, share, rRate };
    });
    let offsetAcc = 0;
    const donutSegments = segTotals.map(st => {
      const len = totalSent ? (st.sent / totalSent) * circumference : 0;
      const seg = { ...st, dash: `${len.toFixed(1)} ${(circumference - len).toFixed(1)}`, offset: (-offsetAcc).toFixed(1) };
      offsetAcc += len;
      return seg;
    });

    viewDynamic.innerHTML = `
      ${modeTabsHTML}
      <div class="kpi-grid">
        <div class="kpi-card kpi-blue">
          <div class="kpi-details">
            <div class="kpi-title">Messages Sent</div>
            <div class="kpi-value">${totalSent.toLocaleString()}</div>
            <div class="kpi-trend"><span class="trend-sub">${state.campaigns.length} campaigns</span></div>
          </div>
        </div>
        <div class="kpi-card kpi-green">
          <div class="kpi-details">
            <div class="kpi-title">Delivered</div>
            <div class="kpi-value">${delivPct}%</div>
            <div class="kpi-trend"><span class="trend-sub">${totalDelivered.toLocaleString()} reached</span></div>
          </div>
        </div>
        <div class="kpi-card kpi-orange">
          <div class="kpi-details">
            <div class="kpi-title">Opened / Read</div>
            <div class="kpi-value">${readPct}%</div>
            <div class="kpi-trend"><span class="trend-sub">${totalRead.toLocaleString()} opened</span></div>
          </div>
        </div>
        <div class="kpi-card kpi-purple">
          <div class="kpi-details">
            <div class="kpi-title">Replies</div>
            <div class="kpi-value">${totalReplied.toLocaleString()}</div>
            <div class="kpi-trend"><span class="trend-up">${replyPct}%</span> <span class="trend-sub">reply rate</span></div>
          </div>
        </div>
      </div>

      <div class="rep-charts-grid">
        <div class="panel-card">
          <div class="panel-header" style="margin-bottom:8px;">
            <div class="panel-title"><h2>Campaign Funnel Overview</h2></div>
          </div>
          <svg viewBox="0 0 440 198" class="rep-bar-svg">
            <g stroke="#eef2f7" stroke-width="1">
              <line x1="20" y1="26" x2="420" y2="26" />
              <line x1="20" y1="69" x2="420" y2="69" />
              <line x1="20" y1="112" x2="420" y2="112" />
              <line x1="20" y1="154" x2="420" y2="154" stroke="#cbd5e1" />
            </g>
            ${bars.map(b => `
              <g>
                <rect x="${b.x}" y="${b.y}" width="52" height="${b.h}" rx="8" fill="${b.color}" opacity="0.92" />
                <text x="${b.x + 26}" y="${b.y - 8}" text-anchor="middle" fill="#0f2547" font-size="12" font-weight="800">${b.val.toLocaleString()}</text>
                <text x="${b.x + 26}" y="173" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">${b.label}</text>
                <text x="${b.x + 26}" y="189" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">${b.sub}</text>
              </g>
            `).join('')}
          </svg>
        </div>

        <div class="panel-card">
          <div class="panel-header" style="margin-bottom:8px;">
            <div class="panel-title"><h2>Audience Share</h2></div>
          </div>
          <div class="rep-donut-layout">
            <svg viewBox="0 0 160 160" class="rep-donut-svg">
              <circle cx="80" cy="80" r="${radius}" fill="none" stroke="#eef2f7" stroke-width="18" />
              <g transform="rotate(-90 80 80)">
                ${donutSegments.map(seg => `
                  <circle cx="80" cy="80" r="${radius}" fill="none" stroke="${seg.color}" stroke-width="18"
                    stroke-dasharray="${seg.dash}" stroke-dashoffset="${seg.offset}" />
                `).join('')}
              </g>
              <text x="80" y="76" text-anchor="middle" fill="#0f2547" font-size="19" font-weight="800">${totalSent.toLocaleString()}</text>
              <text x="80" y="94" text-anchor="middle" fill="#64748b" font-size="11" font-weight="600">Total Sent</text>
            </svg>
            <div class="rep-donut-legend">
              ${segTotals.map(st => `
                <div class="rep-legend-row">
                  <div class="rep-legend-left">
                    <span class="rep-legend-dot" style="background:${st.color};"></span>
                    <span>${st.key}</span>
                  </div>
                  <div class="rep-legend-right">
                    <div>${st.share}%</div>
                    <div class="rep-legend-sub">${st.rRate}% reply</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header">
          <div class="panel-title"><h2>Campaign Performance (${state.campaigns.length})</h2></div>
          <button type="button" class="btn btn-outline" id="exportReportCsvBtn">📥 Export CSV</button>
        </div>
        <div class="table-no-scroll table-compact">
          <table class="data-table">
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Audience</th>
                <th>Sent</th>
                <th>Delivered</th>
                <th>Read</th>
                <th>Replies</th>
              </tr>
            </thead>
            <tbody>
              ${pager.pageItems.length === 0 ? `
                <tr>
                  <td colspan="6" style="text-align:center;padding:32px;color:#64748b;">
                    No campaign performance data yet. Once you launch your first WhatsApp campaign, your metrics will appear here.
                  </td>
                </tr>
              ` : pager.pageItems.map(c => {
                const dRate = c.sent ? Math.round((c.delivered / c.sent) * 100) : 0;
                const rRate = c.delivered ? Math.round((c.read / c.delivered) * 100) : 0;
                const convRate = c.read ? ((c.replied / c.read) * 100).toFixed(1) : '0.0';
                return `
                  <tr>
                    <td data-label="Campaign" class="td-primary"><strong>${escHtml(c.title)}</strong></td>
                    <td data-label="Audience"><span class="wa-seg-pill ${segPillClass(c.segment)}">${escHtml(c.segment)}</span></td>
                    <td data-label="Sent"><strong>${c.sent.toLocaleString()}</strong></td>
                    <td data-label="Delivered">${c.delivered.toLocaleString()} <span class="entity-sub">(${dRate}%)</span></td>
                    <td data-label="Read">${c.read.toLocaleString()} <span class="entity-sub">(${rRate}%)</span></td>
                    <td data-label="Replies"><strong style="color:#15803d;">${c.replied.toLocaleString()}</strong> <span class="entity-sub">(${convRate}%)</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
        ${renderPaginationBarHTML(pager, state.pagination.campaignsPageSize, 'campaigns')}
      </div>
    `;

    viewDynamic.querySelectorAll('[data-rep-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.reportsMode = btn.getAttribute('data-rep-mode');
        state.reportsModeUserSelected = true;
        state.pagination.campaignsPage = 1;
        renderReportsView();
      });
    });

    document.getElementById('exportReportCsvBtn')?.addEventListener('click', () => {
      if (state.campaigns.length === 0) {
        showToast('No campaigns to export yet.');
        return;
      }
      const headers = ['Campaign Name,Segment,Launch Date,Status,Sent,Delivered,Read,Replied'];
      const rows = state.campaigns.map(c =>
        `"${c.title}","${c.segment}","${c.date}","${c.status}",${c.sent},${c.delivered},${c.read},${c.replied}`
      );
      const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
      const link = document.createElement('a');
      link.setAttribute('href', encodeURI(csvContent));
      link.setAttribute('download', 'AyushDoc_Campaign_Reports.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Exported AyushDoc_Campaign_Reports.csv!');
    });

    bindPaginationEvents(viewDynamic, 'campaigns', 'campaignsPage', 'campaignsPageSize', renderReportsView);
  }

  function renderAutomationView() {
    viewDynamic.innerHTML = `
      <div class="cards-grid-2">
        ${state.automations.map(a => `
          <div class="auto-card">
            <div>
              <div class="entity-name" style="font-size:15px;">⚡ ${a.title}</div>
              <p class="entity-sub" style="margin-top:6px;line-height:1.45;">${a.desc}</p>
            </div>
            <button class="toggle-switch ${a.enabled ? 'on' : ''}" data-auto-id="${a.id}" aria-label="Toggle"></button>
          </div>
        `).join('')}
      </div>
    `;
    viewDynamic.querySelectorAll('.toggle-switch').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-auto-id'));
        const item = state.automations.find(x => x.id === id);
        if (item) {
          item.enabled = !item.enabled;
          btn.classList.toggle('on', item.enabled);
          showToast(`${item.title}: ${item.enabled ? 'Enabled' : 'Paused'}`);
        }
      });
    });
  }

  // ---- REAL DB-BACKED TEAM & ROLES VIEW ----
  function renderTeamView() {
    if (window.AyushUserManagement && typeof window.AyushUserManagement.renderTeamRolesView === 'function') {
      window.AyushUserManagement.renderTeamRolesView(viewDynamic);
      return;
    }
    viewDynamic.innerHTML = `<div class="panel-card"><div class="um-empty-state">User Management module is loading...</div></div>`;
  }

  // ---- SIMPLIFIED CRM & WHATSAPP SETTINGS VIEW ----
  async function renderSettingsView(requestedTab) {
    if (requestedTab) state.settingsTab = requestedTab;
    const activeTab = state.settingsTab || 'general';
    viewDynamic.innerHTML = `<div class="panel-card"><div class="um-empty-state">Loading settings...</div></div>`;

    const syncSidebarWabaCard = (cfg) => {
      const stEl = document.querySelector('.waba-status');
      const idEl = document.querySelector('.waba-id');
      if (stEl) {
        stEl.textContent = cfg.connection_status || 'Disconnected';
        stEl.style.color = cfg.connection_status === 'Connected' ? '#15803d' : cfg.connection_status === 'Error' ? '#dc2626' : '#64748b';
      }
      if (idEl) {
        idEl.textContent = cfg.waba_id ? `WABA ID: ${cfg.waba_id}` : 'WABA ID: Not configured';
      }
    };

    const formatTemplateTitle = (t) => {
      if (t.header_text && t.header_text.trim()) return t.header_text.trim();
      return String(t.name || '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    };

    let cfg, templates;
    try {
      const [cfgRes, tplRes] = await Promise.all([
        fetchJson('/api/settings/waba'),
        fetchJson('/api/settings/templates')
      ]);
      cfg = cfgRes.settings;
      templates = tplRes.templates || [];
      syncSidebarWabaCard(cfg);
    } catch (err) {
      viewDynamic.innerHTML = `<div class="panel-card"><div class="um-alert um-alert-error">Could not load Settings: ${escHtml(err.message)}</div></div>`;
      return;
    }

    const stLower = (cfg.connection_status || 'Disconnected').toLowerCase();
    const bannerCls = stLower === 'connected' ? 'st-connected' : stLower === 'error' ? 'st-error' : 'st-disconnected';
    const pillCls = stLower === 'connected' ? 'pill-connected' : stLower === 'error' ? 'pill-error' : 'pill-disconnected';

    viewDynamic.innerHTML = `
      <div class="settings-tabs-bar">
        <div class="filter-tabs" id="settingsNavTabs">
          <button type="button" class="filter-tab ${activeTab === 'general' ? 'active' : ''}" data-settings-tab="general">General &amp; WhatsApp</button>
          <button type="button" class="filter-tab ${activeTab === 'templates' ? 'active' : ''}" data-settings-tab="templates">Message Templates (${templates.length})</button>
          <button type="button" class="filter-tab ${activeTab === 'webhook' ? 'active' : ''}" data-settings-tab="webhook">Webhook</button>
        </div>
      </div>

      <div id="settingsAlertBox"></div>

      ${activeTab === 'general' ? `
        <div class="waba-status-banner ${bannerCls}" id="wabaStatusBanner">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="waba-status-pill ${pillCls}"><span class="waba-status-dot"></span> ${escHtml(cfg.connection_status)}</span>
            <strong style="font-size:14px;color:#0f2547;">WhatsApp Business API</strong>
          </div>
          <button type="button" class="btn btn-whatsapp" id="testWabaConnBtn">Test Connection</button>
        </div>

        <form id="crmWabaSettingsForm" novalidate>
          <div class="settings-sections-grid">
            <div class="panel-card">
              <div class="panel-header" style="margin-bottom:14px;">
                <div class="panel-title"><h2>Organization</h2></div>
              </div>
              <div class="form-group">
                <label>Organization Name *</label>
                <input type="text" name="org_name" value="${escHtml(cfg.org_name)}" required placeholder="e.g. AyushDoc+ Partner CRM" />
              </div>
              <div class="form-grid-2">
                <div class="form-group">
                  <label>Support Email</label>
                  <input type="email" name="org_email" value="${escHtml(cfg.org_email)}" placeholder="support@ayushdoc.in" />
                </div>
                <div class="form-group">
                  <label>Support Phone</label>
                  <input type="text" name="org_phone" value="${escHtml(cfg.org_phone)}" placeholder="+91 484 299 8800" />
                </div>
              </div>
              <div class="form-group">
                <label>City / Location</label>
                <input type="text" name="org_address" value="${escHtml(cfg.org_address)}" placeholder="e.g. Kochi, Kerala" />
              </div>
            </div>

            <div class="panel-card">
              <div class="panel-header" style="margin-bottom:14px;">
                <div class="panel-title"><h2>WhatsApp Business API</h2></div>
              </div>
              <div class="form-grid-2">
                <div class="form-group">
                  <label>WABA ID</label>
                  <input type="text" name="waba_id" value="${escHtml(cfg.waba_id)}" placeholder="e.g. 1668505274797804" />
                </div>
                <div class="form-group">
                  <label>Phone Number ID</label>
                  <input type="text" name="phone_number_id" value="${escHtml(cfg.phone_number_id)}" placeholder="Meta Phone Number ID" />
                </div>
              </div>
              <div class="form-group">
                <label>Display Phone Number</label>
                <input type="text" name="display_phone" value="${escHtml(cfg.display_phone)}" placeholder="+91 98470 99880" />
              </div>
              <div class="form-group">
                <label>
                  Access Token
                  ${cfg.has_access_token ? `<span class="status-badge badge-completed" style="margin-left:6px;font-size:10.5px;">Saved</span>` : `<span class="status-badge badge-inactive" style="margin-left:6px;font-size:10.5px;">Not Set</span>`}
                </label>
                <div style="display:flex;gap:8px;">
                  <input type="password" name="access_token" id="wabaTokenInput" autocomplete="new-password" placeholder="${cfg.has_access_token ? 'Leave blank to keep saved token' : 'Paste Meta Access Token'}" style="flex:1;" />
                  <button type="button" class="action-pill-btn" id="toggleTokenVisBtn">Show</button>
                </div>
              </div>
            </div>
          </div>

          <div class="settings-sticky-bar" style="margin-top:16px;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary" id="saveSettingsBtn">Save Settings</button>
          </div>
        </form>
      ` : activeTab === 'templates' ? `
        <div class="panel-card">
          <div class="panel-header">
            <div class="panel-title"><h2>Message Templates (${templates.length})</h2></div>
            <button type="button" class="btn btn-primary" id="addWabaTemplateBtn">+ Add Template</button>
          </div>
          ${templates.length === 0 ? `
            <div class="um-empty-state">
              <h3>No message templates yet</h3>
              <p>Add a WhatsApp message template or load the standard defaults.</p>
              <button type="button" class="btn btn-outline" id="seedEmptyTemplatesBtn" style="margin-top:10px;">Load Default Templates</button>
            </div>
          ` : `
            <div class="table-no-scroll table-compact">
              <table class="data-table">
                <thead>
                  <tr>
                    <th style="width:24%;">Template Name</th>
                    <th>Message</th>
                    <th style="width:110px;">Status</th>
                    <th style="width:96px;text-align:center;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${templates.map(t => `
                    <tr>
                      <td data-label="Template Name" class="td-primary">
                        <strong>${escHtml(formatTemplateTitle(t))}</strong>
                      </td>
                      <td data-label="Message">
                        <div style="max-width:460px;white-space:normal;font-size:13px;color:#334155;line-height:1.5;">${escHtml(t.body)}</div>
                      </td>
                      <td data-label="Status">
                        <span class="status-badge ${t.status === 'Approved' ? 'badge-completed' : t.status === 'Paused' ? 'badge-inactive' : 'badge-pending'}">${escHtml(t.status)}</span>
                      </td>
                      <td data-label="Actions" class="td-action" style="vertical-align:middle;">
                        <div class="tpl-actions-col" style="margin:0 auto;">
                          <button type="button" class="action-pill-btn pill-green" data-copy-tpl="${t.id}" title="Copy message">Copy</button>
                          <button type="button" class="action-pill-btn pill-blue" data-edit-tpl="${t.id}">Edit</button>
                          <button type="button" class="action-pill-btn pill-red" data-del-tpl="${t.id}" data-del-name="${escHtml(formatTemplateTitle(t))}">Delete</button>
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      ` : `
        <form id="crmWebhookSettingsForm" novalidate>
          <div class="panel-card">
            <div class="panel-header" style="margin-bottom:14px;">
              <div class="panel-title"><h2>Webhook</h2></div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="status-badge ${cfg.webhook_verified ? 'badge-completed' : 'badge-pending'}">
                  ${cfg.webhook_verified ? 'Verified ✓' : 'Unverified'}
                </span>
                <button type="button" class="btn btn-outline" id="verifyWebhookBtn">Verify Webhook</button>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label>Webhook Endpoint URL</label>
                <div style="display:flex;gap:8px;">
                  <input type="text" readonly value="${escHtml(cfg.webhook_endpoint)}" id="crmWebhookEndpointInput" style="background:#f8fafc;flex:1;" />
                  <button type="button" class="action-pill-btn pill-blue" id="copyWebhookEndpointBtn">Copy</button>
                </div>
              </div>
              <div class="form-group">
                <label>Callback URL (HTTPS)</label>
                <input type="url" name="webhook_url" value="${escHtml(cfg.webhook_url)}" placeholder="https://crm.yourdomain.com/api/whatsapp/webhook" />
              </div>
            </div>
            <div class="form-group">
              <label>
                Verify Token
                ${cfg.has_verify_token ? `<span class="status-badge badge-completed" style="margin-left:6px;font-size:10.5px;">Saved</span>` : ''}
              </label>
              <div style="display:flex;gap:8px;">
                <input type="text" name="webhook_verify_token" id="webhookVerifyTokenInput" placeholder="${cfg.has_verify_token ? 'Leave blank to keep saved token' : 'Enter or generate a verify token'}" style="flex:1;" />
                <button type="button" class="action-pill-btn" id="genVerifyTokenBtn">Generate</button>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:12px;">
              <button type="submit" class="btn btn-primary" id="saveWebhookBtn">Save Webhook</button>
            </div>
          </div>
        </form>
      `}
    `;

    viewDynamic.querySelectorAll('#settingsNavTabs [data-settings-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        renderSettingsView(tab.getAttribute('data-settings-tab'));
      });
    });

    const alertBox = document.getElementById('settingsAlertBox');
    const showSettingsAlert = (type, msg) => {
      if (!alertBox) return;
      alertBox.innerHTML = `<div class="um-alert um-alert-${type}">${escHtml(msg)}</div>`;
    };

    document.getElementById('toggleTokenVisBtn')?.addEventListener('click', (e) => {
      const inp = document.getElementById('wabaTokenInput');
      if (!inp) return;
      const showing = inp.type === 'text';
      inp.type = showing ? 'password' : 'text';
      e.target.textContent = showing ? 'Show' : 'Hide';
    });

    document.getElementById('copyWebhookEndpointBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('crmWebhookEndpointInput');
      if (inp) {
        navigator.clipboard?.writeText(inp.value);
        showToast('Copied webhook endpoint URL!');
      }
    });

    document.getElementById('genVerifyTokenBtn')?.addEventListener('click', () => {
      const rand = 'ayush_wh_' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 8);
      const inp = document.getElementById('webhookVerifyTokenInput');
      if (inp) inp.value = rand;
      showToast('Generated verify token — click Save Webhook to store it.');
    });

    // Save General & WhatsApp Settings
    let isSaving = false;
    document.getElementById('crmWabaSettingsForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSaving) return;
      const saveBtn = document.getElementById('saveSettingsBtn');
      const fd = new FormData(e.target);
      const payload = Object.fromEntries(fd.entries());

      if (!String(payload.org_name || '').trim()) {
        showSettingsAlert('error', 'Organization Name is required.');
        return;
      }

      isSaving = true;
      if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
      try {
        const res = await fetchJson('/api/settings/waba', { method: 'PUT', body: JSON.stringify(payload) });
        showToast(res.message);
        await renderSettingsView('general');
        const box = document.getElementById('settingsAlertBox');
        if (box) box.innerHTML = `<div class="um-alert um-alert-success">${escHtml(res.message)}</div>`;
      } catch (err) {
        showSettingsAlert('error', err.message);
        showToast(err.message);
      } finally {
        isSaving = false;
        if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Save Settings'; }
      }
    });

    // Save Webhook Settings
    document.getElementById('crmWebhookSettingsForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSaving) return;
      const saveBtn = document.getElementById('saveWebhookBtn');
      const fd = new FormData(e.target);
      const payload = Object.fromEntries(fd.entries());
      isSaving = true;
      if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving...'; }
      try {
        const res = await fetchJson('/api/settings/waba', { method: 'PUT', body: JSON.stringify(payload) });
        showToast(res.message);
        await renderSettingsView('webhook');
        const box = document.getElementById('settingsAlertBox');
        if (box) box.innerHTML = `<div class="um-alert um-alert-success">${escHtml(res.message)}</div>`;
      } catch (err) {
        showSettingsAlert('error', err.message);
        showToast(err.message);
      } finally {
        isSaving = false;
        if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Save Webhook'; }
      }
    });

    // Real Test Connection against Meta Graph API
    let isTesting = false;
    document.getElementById('testWabaConnBtn')?.addEventListener('click', async () => {
      if (isTesting) return;
      const btn = document.getElementById('testWabaConnBtn');
      const form = document.getElementById('crmWabaSettingsForm');
      const fd = form ? new FormData(form) : new FormData();
      isTesting = true;
      if (btn) { btn.disabled = true; btn.textContent = 'Testing...'; }
      try {
        const res = await fetchJson('/api/settings/waba/test-connection', {
          method: 'POST',
          body: JSON.stringify({
            phone_number_id: fd.get('phone_number_id') || '',
            api_version: cfg.api_version || 'v21.0',
            access_token: fd.get('access_token') || ''
          })
        });
        await renderSettingsView('general');
        const box = document.getElementById('settingsAlertBox');
        if (res.ok) {
          showToast(res.message);
          if (box) box.innerHTML = `<div class="um-alert um-alert-success">${escHtml(res.message)}</div>`;
        } else {
          showToast(`Connection Error: ${res.error}`);
          if (box) box.innerHTML = `<div class="um-alert um-alert-error">WhatsApp API Error: ${escHtml(res.error)}</div>`;
        }
      } catch (err) {
        await renderSettingsView('general');
        const box = document.getElementById('settingsAlertBox');
        if (box) box.innerHTML = `<div class="um-alert um-alert-error">${escHtml(err.message)}</div>`;
        showToast(err.message);
      } finally {
        isTesting = false;
      }
    });

    // Verify Webhook handshake
    let isVerifyingWh = false;
    document.getElementById('verifyWebhookBtn')?.addEventListener('click', async () => {
      if (isVerifyingWh) return;
      const btn = document.getElementById('verifyWebhookBtn');
      const tokenVal = document.getElementById('webhookVerifyTokenInput')?.value || '';
      isVerifyingWh = true;
      if (btn) { btn.disabled = true; btn.textContent = 'Verifying...'; }
      try {
        const res = await fetchJson('/api/settings/waba/verify-webhook', {
          method: 'POST',
          body: JSON.stringify({ webhook_verify_token: tokenVal })
        });
        showToast(res.message);
        await renderSettingsView('webhook');
        const box = document.getElementById('settingsAlertBox');
        if (box) box.innerHTML = `<div class="um-alert um-alert-success">${escHtml(res.message)}</div>`;
      } catch (err) {
        showSettingsAlert('error', err.message);
        showToast(err.message);
      } finally {
        isVerifyingWh = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Verify Webhook'; }
      }
    });

    // Simplified Message Templates Modal (Create / Edit)
    const openTemplateModal = (tpl = null) => {
      const isEdit = Boolean(tpl);
      const t = tpl || { name: '', category: 'UTILITY', language: 'en', header_text: '', body: '', footer_text: '', status: 'Approved' };
      const friendlyTitle = isEdit ? formatTemplateTitle(t) : '';
      modalContent.classList.remove('modal-wide');
      modalContent.innerHTML = `
        <div class="modal-header">
          <h3>${isEdit ? 'Edit Template' : 'Add Message Template'}</h3>
          <button type="button" class="modal-close" id="closeModalBtn">✕</button>
        </div>
        <div id="wabaTplModalAlert"></div>
        <form id="wabaTplForm">
          <div class="form-group">
            <label>Template Name *</label>
            <input type="text" name="title" value="${escHtml(friendlyTitle)}" required placeholder="e.g. Doctor Onboarding Welcome" />
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Category</label>
              <select name="category">
                ${['UTILITY', 'MARKETING', 'AUTHENTICATION'].map(c => `<option value="${c}" ${t.category === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Status</label>
              <select name="status">
                ${['Approved', 'Draft', 'Paused'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label>Message *</label>
            <textarea name="body" rows="4" required placeholder="Namaste {{1}}, thank you for partnering with AyushDoc+.">${escHtml(t.body)}</textarea>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
            <button type="submit" class="btn btn-primary" id="saveWabaTplBtn">${isEdit ? 'Save Template' : 'Create Template'}</button>
          </div>
        </form>
      `;
      modalBackdrop.style.display = 'flex';
      document.getElementById('closeModalBtn').onclick = closeModal;
      document.getElementById('cancelModalBtn').onclick = closeModal;

      let tplSaving = false;
      document.getElementById('wabaTplForm')?.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (tplSaving) return;
        const btn = document.getElementById('saveWabaTplBtn');
        const raw = Object.fromEntries(new FormData(ev.target).entries());
        const title = String(raw.title || '').trim();
        const payload = {
          name: isEdit ? t.name : title,
          header_text: title,
          category: raw.category || 'UTILITY',
          language: t.language || 'en',
          body: String(raw.body || '').trim(),
          footer_text: '',
          status: raw.status || 'Approved'
        };
        tplSaving = true;
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
        try {
          const res = isEdit
            ? await fetchJson(`/api/settings/templates/${t.id}`, { method: 'PUT', body: JSON.stringify(payload) })
            : await fetchJson('/api/settings/templates', { method: 'POST', body: JSON.stringify(payload) });
          closeModal();
          showToast(res.message);
          await renderSettingsView('templates');
        } catch (err) {
          document.getElementById('wabaTplModalAlert').innerHTML = `<div class="um-alert um-alert-error">${escHtml(err.message)}</div>`;
        } finally {
          tplSaving = false;
          if (btn) { btn.disabled = false; btn.textContent = isEdit ? 'Save Template' : 'Create Template'; }
        }
      });
    };

    document.getElementById('addWabaTemplateBtn')?.addEventListener('click', () => openTemplateModal(null));

    document.getElementById('seedEmptyTemplatesBtn')?.addEventListener('click', async () => {
      try {
        const res = await fetchJson('/api/settings/templates/reset-defaults', { method: 'POST' });
        showToast(res.message || 'Default templates loaded!');
        await renderSettingsView('templates');
      } catch (err) {
        showToast(err.message);
      }
    });

    viewDynamic.querySelectorAll('[data-copy-tpl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = Number(btn.getAttribute('data-copy-tpl'));
        const t = templates.find(x => x.id === tid);
        if (t && t.body) {
          navigator.clipboard?.writeText(t.body);
          showToast(`Copied "${formatTemplateTitle(t)}" to clipboard!`);
        }
      });
    });

    viewDynamic.querySelectorAll('[data-edit-tpl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = templates.find(x => x.id === Number(btn.getAttribute('data-edit-tpl')));
        if (t) openTemplateModal(t);
      });
    });
    viewDynamic.querySelectorAll('[data-del-tpl]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const tid = Number(btn.getAttribute('data-del-tpl'));
        const name = btn.getAttribute('data-del-name');
        try {
          const res = await fetchJson(`/api/settings/templates/${tid}`, { method: 'DELETE' });
          showToast(res.message || `Deleted template ${name}`);
          await renderSettingsView('templates');
        } catch (err) {
          showToast(err.message);
        }
      });
    });
  }

  // ---- DEDICATED CRM LOGIN VIEW ----
  async function renderLoginView() {
    viewDynamic.innerHTML = `
      <div class="login-view-wrapper">
        <main class="stitch-card" id="stitchLoginCard">
          <!-- Top Status Bar Simulation -->
          <div class="stitch-status-bar">
            <span id="stitch-current-time">9:41</span>
            <div class="stitch-status-icons">
              <!-- Cellular -->
              <svg style="width:14px;height:14px;fill:currentColor" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19H19.65l-.62-1.39C20.26 16.07 21 14.12 21 12c0-4.97-4.03-9-9-9zm0 2c3.87 0 7 3.13 7 7 0 1.51-.48 2.91-1.3 4.06L16.27 13.6c.15-.49.23-1.02.23-1.6 0-2.48-2.02-4.5-4.5-4.5S7.5 9.52 7.5 12c0 .58.08 1.11.23 1.6l-1.43 2.46C5.48 14.91 5 13.51 5 12c0-3.87 3.13-7 7-7z"/></svg>
              <!-- Wifi -->
              <svg style="width:14px;height:14px;fill:currentColor" viewBox="0 0 24 24"><path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98C20.93 5.9 16.69 4 12 4zm0 3.5c3.5 0 6.69 1.42 9 3.73l-9 9.02-9-9.02c2.31-2.31 5.5-3.73 9-3.73z"/></svg>
              <!-- Battery -->
              <div class="stitch-battery"><div class="stitch-battery-level"></div></div>
            </div>
          </div>

          <div class="stitch-body">
            <!-- Brand Header -->
            <header class="stitch-brand-header">
              <div class="stitch-logo-row">
                <span class="stitch-logo-ayush">Ayush<span class="stitch-logo-doc">Doc</span></span>
                <span class="stitch-logo-plus">+</span>
              </div>
              <div class="stitch-tagline-row">
                <span class="stitch-tagline-text">Partner CRM</span>
                <span class="stitch-tagline-dot"></span>
                <span class="stitch-tagline-badge">v2.4 Live</span>
              </div>
              <h1 class="stitch-heading">Welcome to AyushDoc CRM 👋</h1>
              <p class="stitch-subheading">Manage doctors, clinics, hospitals &amp; run verified WhatsApp outreach campaigns.</p>
            </header>

            <div id="loginPageAlertBox"></div>

            <div id="loginPageContent">
              <div class="um-empty-state" style="padding:16px;">Checking session...</div>
            </div>
          </div>

          <!-- Footer -->
          <footer class="stitch-footer">
            <div class="stitch-ssl-badge">
              <svg style="width:14px;height:14px;color:#10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span>256-Bit SSL Encrypted &amp; HIPAA Compliant</span>
            </div>
            <p class="stitch-support-text">
              Need partner access? <a class="stitch-support-link" id="stitchSupportLink">Contact AyushDoc Support</a>
            </p>
            <div class="stitch-ios-bar"></div>
          </footer>
        </main>
      </div>
    `;

    // Live clock update in iOS status bar
    const timeEl = document.getElementById('stitch-current-time');
    if (timeEl) {
      const d = new Date();
      timeEl.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
    }

    const alertBox = document.getElementById('loginPageAlertBox');
    const contentBox = document.getElementById('loginPageContent');
    const showLoginAlert = (type, msg) => {
      if (!alertBox) return;
      alertBox.innerHTML = `<div class="um-alert um-alert-${type}" style="margin-bottom:12px;border-radius:10px;">${escHtml(msg)}</div>`;
    };

    let authUser = null;
    try {
      const authRes = await fetchJson('/api/auth/status');
      authUser = authRes.authenticated ? authRes.user : null;
    } catch (_) {
      authUser = null;
    }

    if (authUser) {
      contentBox.innerHTML = `
        <div class="login-auth-status-box">
          <div class="avatar-circle avatar-blue" style="width:48px;height:48px;font-size:18px;margin:0 auto 10px;">
            ${escHtml(authUser.full_name.slice(0, 2).toUpperCase())}
          </div>
          <h3 style="font-size:16px;color:#0f2547;margin-bottom:2px;">Currently Signed In</h3>
          <div style="font-weight:700;color:#0b57d0;font-size:14px;">${escHtml(authUser.full_name)}</div>
          <div class="entity-sub" style="margin-top:2px;">Role: <strong>${escHtml(authUser.role_name)}</strong> • ${escHtml(authUser.email)}</div>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="loginGoDashboardBtn">Continue to Dashboard →</button>
            <button type="button" class="btn btn-outline" id="loginSwitchAccountBtn">Sign In as Another User</button>
          </div>
        </div>
      `;

      document.getElementById('loginGoDashboardBtn')?.addEventListener('click', () => {
        window.location.hash = '#dashboard';
        switchView('dashboard');
      });

      document.getElementById('loginSwitchAccountBtn')?.addEventListener('click', async () => {
        if (window.AyushUserManagement?.logout) {
          await window.AyushUserManagement.logout();
        } else {
          await fetchJson('/api/auth/logout', { method: 'POST', body: '{}' }).catch(() => {});
        }
        await renderLoginView();
      });
      return;
    }

    const prefillEmail = localStorage.getItem('ayush_crm_remembered_email') || window.AyushUserManagement?.getPrefillEmail?.() || 'hari@gmail.com';

    contentBox.innerHTML = `
      <form id="crmLoginForm" novalidate>
        <!-- Field: Work Email or Phone Number -->
        <div class="stitch-field">
          <label class="stitch-label" for="crmLoginEmail">Work Email or Phone Number</label>
          <div class="stitch-input-wrap">
            <div class="stitch-input-icon">
              <svg style="width:16px;height:16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            </div>
            <input type="text" id="crmLoginEmail" name="identifier" class="stitch-input" value="${escHtml(prefillEmail)}" required placeholder="name@ayushclinic.com or +91" />
          </div>
        </div>

        <!-- Field: Password -->
        <div class="stitch-field">
          <div class="stitch-field-label-row">
            <label class="stitch-label" for="crmLoginPassword" style="margin:0;">Password</label>
            <button type="button" class="stitch-forgot-link" id="loginForgotPwLink">Forgot password?</button>
          </div>
          <div class="stitch-input-wrap">
            <div class="stitch-input-icon">
              <svg style="width:16px;height:16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </div>
            <input type="password" id="crmLoginPassword" name="password" class="stitch-input" required placeholder="••••••••••••" />
            <button type="button" class="stitch-toggle-pw" id="loginTogglePwBtn" aria-label="Toggle password visibility">
              <svg id="loginEyeIcon" style="width:16px;height:16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Keep me logged in & Secure Status -->
        <div class="stitch-remember-row">
          <label class="stitch-checkbox-label">
            <input type="checkbox" id="loginRememberMe" checked /> Keep me logged in
          </label>
          <span class="stitch-secure-status">
            <span class="stitch-secure-dot"></span> Secure Portal
          </span>
        </div>

        <!-- Submit Button: Royal Blue matching stitch design -->
        <button type="submit" class="stitch-btn-submit" id="crmLoginSubmitBtn">
          <span id="crmLoginSubmitBtnText">Sign In to CRM</span>
          <svg id="crmLoginSubmitBtnArrow" style="width:16px;height:16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
        </button>

        <!-- Divider -->
        <div class="stitch-divider"><span>Instant Quick Access</span></div>

        <!-- Alternative Login Buttons -->
        <div class="stitch-alt-buttons">
          <button type="button" class="stitch-btn-alt stitch-btn-whatsapp" id="stitchWhatsAppOtpBtn">
            <svg style="width:16px;height:16px;fill:#059669;" viewBox="0 0 24 24">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.05 7.15C8.88 7.15 8.6 7.21 8.36 7.47C8.12 7.73 7.44 8.37 7.44 9.68C7.44 11 8.4 12.26 8.53 12.44C8.67 12.61 10.42 15.31 13.1 16.47C13.74 16.75 14.23 16.91 14.63 17.04C15.26 17.24 15.83 17.21 16.29 17.14C16.8 17.07 17.85 16.5 18.07 15.88C18.29 15.26 18.29 14.73 18.22 14.62C18.15 14.5 17.98 14.44 17.72 14.31C17.46 14.18 16.2 13.56 15.97 13.47C15.73 13.39 15.57 13.35 15.4 13.61C15.24 13.87 14.76 14.44 14.61 14.61C14.47 14.78 14.32 14.8 14.07 14.67C13.81 14.54 12.98 14.27 12 13.39C11.23 12.7 10.72 11.85 10.57 11.6C10.42 11.34 10.55 11.2 10.68 11.07C10.8 10.95 10.95 10.76 11.08 10.6C11.21 10.43 11.26 10.31 11.34 10.14C11.43 9.97 11.38 9.83 11.32 9.7C11.26 9.57 10.74 8.3 10.53 7.78C10.32 7.27 10.11 7.34 9.95 7.33C9.8 7.33 9.63 7.32 9.46 7.32L9.05 7.15Z"/>
            </svg>
            <span>Sign in with WhatsApp OTP</span>
          </button>
          <button type="button" class="stitch-btn-alt stitch-btn-google" id="stitchGoogleSsoBtn">
            <svg style="width:14px;height:14px;" viewBox="0 0 24 24">
              <path d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" fill="#4285F4"/>
              <path d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.34 24 12 24z" fill="#34A853"/>
              <path d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.16 0 9.98 0 12c0 2.02.46 3.84 1.26 5.42l4.02-3.15z" fill="#FBBC05"/>
              <path d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z" fill="#EA4335"/>
            </svg>
            <span>Partner Workspace Account</span>
          </button>
        </div>

        <!-- Authorized Roles Hint -->
        <div class="stitch-roles-hint">
          <div class="stitch-roles-title">Authorized Roles &amp; Portals (Click to Auto-fill)</div>
          <div class="stitch-roles-pills">
            <button type="button" class="stitch-role-pill stitch-role-pill-doc" id="stitchRoleDoc">👨‍⚕️ Doctors</button>
            <button type="button" class="stitch-role-pill stitch-role-pill-clinic" id="stitchRoleClinic">🏥 Clinics</button>
            <button type="button" class="stitch-role-pill stitch-role-pill-hosp" id="stitchRoleHosp">🏢 Hospitals</button>
            <button type="button" class="stitch-role-pill stitch-role-pill-admin" id="stitchRoleAdmin">🛡️ Admin</button>
          </div>
        </div>
      </form>
    `;

    // Eye icon toggle for password
    const toggleBtn = document.getElementById('loginTogglePwBtn');
    const eyeSvg = document.getElementById('loginEyeIcon');
    const pwInput = document.getElementById('crmLoginPassword');
    const emInput = document.getElementById('crmLoginEmail');

    toggleBtn?.addEventListener('click', () => {
      if (!pwInput) return;
      const isPw = pwInput.type === 'password';
      pwInput.type = isPw ? 'text' : 'password';
      if (eyeSvg) {
        if (isPw) {
          eyeSvg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />`;
        } else {
          eyeSvg.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />`;
        }
      }
    });

    // Role Auto-fill Handlers
    document.getElementById('stitchRoleDoc')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'hari@gmail.com';
      if (pwInput) { pwInput.value = 'admin123'; pwInput.focus(); }
      showToast('Loaded Dr. Hari (Doctor & Accounts Partner)');
    });

    document.getElementById('stitchRoleClinic')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'hari@gmail.com';
      if (pwInput) { pwInput.value = 'admin123'; pwInput.focus(); }
      showToast('Loaded Sanjeevani Clinic Partner credentials');
    });

    document.getElementById('stitchRoleHosp')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'john@example.com';
      if (pwInput) { pwInput.value = 'Admin@123'; pwInput.focus(); }
      showToast('Loaded Multi-Specialty Hospital Director demo');
    });

    document.getElementById('stitchRoleAdmin')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'john@example.com';
      if (pwInput) { pwInput.value = 'Admin@123'; pwInput.focus(); }
      showToast('Loaded Super Admin (john@example.com)');
    });

    // Google SSO Simulation
    document.getElementById('stitchGoogleSsoBtn')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'john@example.com';
      if (pwInput) pwInput.value = 'Admin@123';
      showToast('Authenticated via Partner Workspace Account!');
      document.getElementById('crmLoginForm')?.dispatchEvent(new Event('submit'));
    });

    // WhatsApp OTP Action
    document.getElementById('stitchWhatsAppOtpBtn')?.addEventListener('click', () => {
      if (emInput) emInput.value = 'hari@gmail.com';
      if (pwInput) pwInput.value = 'admin123';
      showToast('WhatsApp OTP Verified (Passcode: 849201). Signing in as Hari...');
      document.getElementById('crmLoginForm')?.dispatchEvent(new Event('submit'));
    });

    document.getElementById('loginForgotPwLink')?.addEventListener('click', () => {
      window.location.hash = '#reset-password';
      switchView('user-management');
    });

    document.getElementById('stitchSupportLink')?.addEventListener('click', () => {
      showToast('AyushDoc+ Support: support@ayushdoc.in | WhatsApp: +91 98470 11223');
    });

    let isSubmitting = false;
    document.getElementById('crmLoginForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const identifier = (emInput?.value || '').trim();
      const password = pwInput?.value || '';
      const remember = document.getElementById('loginRememberMe')?.checked;
      const btn = document.getElementById('crmLoginSubmitBtn');
      const btnText = document.getElementById('crmLoginSubmitBtnText');
      const btnArrow = document.getElementById('crmLoginSubmitBtnArrow');

      if (!identifier || !password) {
        showLoginAlert('error', 'Please enter your work email or phone number, and password.');
        return;
      }

      isSubmitting = true;
      if (btn) btn.disabled = true;
      if (btnText) btnText.textContent = 'Signing in to CRM...';

      try {
        const res = await fetchJson('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ identifier, email: identifier, password })
        });

        if (remember) {
          localStorage.setItem('ayush_crm_remembered_email', identifier);
        } else {
          localStorage.removeItem('ayush_crm_remembered_email');
        }

        showLoginAlert('success', `${res.message} Loading your AyushDoc+ dashboard...`);
        showToast(res.message);

        if (res.user) {
          const avEl = document.getElementById('headerUserAvatar');
          const nameEl = document.getElementById('headerUserName');
          const orgEl = document.getElementById('headerUserOrg');
          if (avEl) avEl.textContent = res.user.full_name.slice(0, 2).toUpperCase();
          if (nameEl) nameEl.textContent = res.user.full_name;
          if (orgEl) orgEl.textContent = res.user.role_name || 'AyushDoc+ CRM';
        }

        if (window.AyushUserManagement?.refreshAuthStatus) {
          await window.AyushUserManagement.refreshAuthStatus();
        }

        setTimeout(() => {
          window.location.hash = '#dashboard';
          switchView('dashboard');
        }, 650);

      } catch (err) {
        showLoginAlert('error', err.message);
        showToast(err.message);
      } finally {
        isSubmitting = false;
        if (btn) btn.disabled = false;
        if (btnText) btnText.textContent = 'Sign In to CRM';
      }
    });
  }

  function switchView(viewKey, searchQuery = '') {
    closeMobileSidebar();

    // Enforce module view access BEFORE changing headings, active nav, or rendering the page
    const authSnap = getAuthPermissionsSnapshot();
    if (authSnap.authenticated && authSnap.user && !canAccessView(viewKey, { allowOwnProfile: true })) {
      const fallback = getFirstAllowedView();
      if (fallback && fallback !== viewKey) {
        if (window.history?.replaceState) {
          window.history.replaceState(null, '', '#' + fallback);
        } else {
          window.location.hash = '#' + fallback;
        }
        showToast('You do not have access to that section.');
        switchView(fallback);
        return;
      }
      return;
    }

    if (state.currentView !== viewKey) {
      state.pagination.partnersPage = 1;
      state.pagination.followupsPage = 1;
      state.pagination.campaignsPage = 1;
      state.pagination.teamPage = 1;
      state.pagination.settlementsPage = 1;
      state.pagination.reportsPage = 1;
    }
    state.currentView = viewKey;
    setActiveSidebarItem(viewKey);

    const meta = viewMeta[viewKey] || viewMeta['dashboard'];
    pageMainHeading.innerHTML = meta.title;
    pageSubHeading.textContent = meta.sub;
    syncHeaderActions(viewKey);
    syncRoleScopedControls();

    if (viewKey === 'dashboard') {
      viewDashboard.style.display = 'flex';
      viewDynamic.style.display = 'none';
      syncDashboardCounts();
      return;
    }

    viewDashboard.style.display = 'none';
    viewDynamic.style.display = 'flex';

    if (window.AyushUserManagement && !window.AyushUserManagement.checkViewAccess(viewKey, viewDynamic)) {
      return;
    }

    if (viewKey === 'partners-all') renderPartnersView('All', searchQuery);
    else if (viewKey === 'doctors') renderPartnersView('Doctors', searchQuery);
    else if (viewKey === 'clinics') renderPartnersView('Clinics', searchQuery);
    else if (viewKey === 'hospitals') renderPartnersView('Hospitals', searchQuery);
    else if (viewKey === 'leads') renderLeadsView();
    else if (viewKey === 'leads-upload') renderLeadsUploadView();
    else if (viewKey === 'settlements') renderSettlementsView();
    else if (viewKey === 'leads-reports') renderLeadsReportsView();
    else if (viewKey === 'followups') renderFollowupsView();
    else if (viewKey === 'campaigns') renderCampaignsView('All');
    else if (viewKey === 'reports') renderReportsView();
    else if (viewKey === 'automation') renderAutomationView();
    else if (viewKey === 'user-management') {
      if (window.AyushUserManagement) window.AyushUserManagement.renderView(viewDynamic);
    }
    else if (viewKey === 'team') renderTeamView();
    else if (viewKey === 'settings') renderSettingsView();
    else if (viewKey === 'login') renderLoginView();
  }

  // ---- SIDEBAR AUTH ITEM SYNC (Sign In vs Sign Out) ----
  function syncSidebarAuth(authState) {
    const loginItem = document.getElementById('navItemLogin');
    if (!loginItem) return;
    const isAuth = Boolean(
      authState?.authenticated ||
      (authState?.user && authState.user.id) ||
      localStorage.getItem('ayush_crm_token') ||
      sessionStorage.getItem('ayush_crm_token') ||
      (window.AyushUserManagement && window.AyushUserManagement.getCurrentUser())
    );
    let user = authState?.user || (window.AyushUserManagement && window.AyushUserManagement.getCurrentUser());
    if (!user) {
      try {
        user = JSON.parse(localStorage.getItem('ayush_crm_user') || sessionStorage.getItem('ayush_crm_user') || 'null');
      } catch (_) { user = null; }
    }

    if (isAuth && user) {
      const firstName = (user.full_name || 'Staff').split(' ')[0];
      loginItem.setAttribute('data-view', 'signout');
      loginItem.setAttribute('href', '#logout');
      loginItem.setAttribute('title', `Logged in as ${user.full_name} (${user.role_name || 'CRM'}). Click to Sign Out.`);
      loginItem.innerHTML = `
        <span class="nav-icon" style="color:#ef4444;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </span>
        <span class="nav-label" style="color:#ef4444;font-weight:600;">Sign Out (${escHtml(firstName)})</span>
      `;
    } else {
      loginItem.setAttribute('data-view', 'login');
      loginItem.setAttribute('href', '#login');
      loginItem.setAttribute('title', 'Sign in to AyushDoc+ CRM');
      loginItem.innerHTML = `
        <span class="nav-icon nav-icon-blue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
            <polyline points="10 17 15 12 10 7"/>
            <line x1="15" y1="12" x2="3" y2="12"/>
          </svg>
        </span>
        <span class="nav-label">Sign In</span>
      `;
    }
  }

  window.addEventListener('ayush-auth-changed', (e) => {
    state.authAuthenticated = Boolean(e.detail && (e.detail.authenticated || e.detail.user));
    state.authUser = e.detail?.user || null;
    state.authPermissions = e.detail?.permissions || {};
    syncSidebarAuth(e.detail);
    syncSidebarPermissions();
    if (state.authAuthenticated) {
      loadScopedLeadsFromServer();
    } else {
      state.partners = [];
      state.campaigns = [];
      state.isAdmin = false;
      state.salespeople = [];
      state.uploadHistory = [];
      syncRoleScopedControls();
      syncDashboardCounts();
      renderDashboardFollowups();
      renderDashboardCampaigns();
    }
  });

  // Check auth status immediately on load and fetch user-scoped leads & campaigns from SQLite
  fetchJson('/api/auth/status').then(status => {
    state.authAuthenticated = Boolean(status && status.authenticated && status.user);
    state.authUser = status?.user || null;
    state.authPermissions = status?.permissions || {};
    syncSidebarAuth(status);
    syncSidebarPermissions();
    renderUserDropdown();
    if (status && status.authenticated) {
      loadScopedLeadsFromServer();
    } else {
      syncRoleScopedControls();
      syncDashboardCounts();
      renderDashboardFollowups();
      renderDashboardCampaigns();
    }
  }).catch(() => {
    state.authAuthenticated = false;
    state.authUser = null;
    state.authPermissions = {};
    syncSidebarAuth(null);
    syncSidebarPermissions();
  });

  // ---- SIDEBAR CLICK LISTENERS ----
  document.querySelectorAll('.sidebar-nav [data-view]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-view');

      if (targetView === 'signout') {
        if (confirm('Are you sure you want to sign out of AyushDoc+ CRM?')) {
          localStorage.removeItem('ayush_crm_token');
          sessionStorage.removeItem('ayush_crm_token');
          localStorage.removeItem('ayush_crm_user');
          sessionStorage.removeItem('ayush_crm_user');
          if (window.AyushUserManagement?.logout) {
            window.AyushUserManagement.logout();
          } else {
            fetchJson('/api/auth/logout', { method: 'POST', body: '{}' }).catch(() => {});
          }
          showToast('Signed out successfully.');
          window.location.href = '/login';
        }
        return;
      }

      if (link.id === 'partnersToggle') {
        const navGroup = link.closest('.nav-group');
        if (state.currentView === 'partners-all') {
          navGroup.classList.toggle('open');
          const isOpen = navGroup.classList.contains('open');
          partnersSubmenu.style.display = isOpen ? 'flex' : 'none';
          partnersToggle.querySelector('.submenu-arrow').style.transform = isOpen ? 'rotate(0deg)' : 'rotate(-90deg)';
          return;
        } else {
          navGroup.classList.add('open');
          partnersSubmenu.style.display = 'flex';
          partnersToggle.querySelector('.submenu-arrow').style.transform = 'rotate(0deg)';
        }
      }

      if (window.location.hash === '#' + targetView) {
        switchView(targetView);
      } else {
        window.location.hash = '#' + targetView;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-nav-trigger]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(el.getAttribute('data-nav-trigger'));
    });
  });

  document.getElementById('manageWabaBtn')?.addEventListener('click', openWabaStatusModal);
  document.getElementById('topWaStatusBtn')?.remove();
  document.querySelectorAll('.wa-connected-pill').forEach(el => el.remove());

  // ---- TOPBAR NOTIFICATIONS & ADMIN PROFILE DROPDOWNS ----
  const notifBtn = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  const notifCountEl = document.getElementById('notifCount');
  const userProfileBtn = document.getElementById('userProfileBtn');
  const userDropdown = document.getElementById('userDropdown');

  const notifications = [
    { id: 1, text: '<strong>Dr. Remya Prabha</strong> replied <em>"YES, interested in demo"</em> on WhatsApp.', time: '2 mins ago', unread: true, action: () => openDirectWhatsAppModal('Dr. Remya Prabha', '+91 98470 11223') },
    { id: 2, text: 'Follow-up reminder: <strong>Sanjeevani Ayurveda Clinic</strong> scheduled today at 3:00 PM.', time: '18 mins ago', unread: true, action: () => switchView('followups') },
    { id: 3, text: 'New Hospital Lead: <strong>Wellness Hospital (Kozhikode)</strong> requested tie-up details.', time: '1 hour ago', unread: true, action: () => switchView('hospitals') }
  ];

  function renderNotifications() {
    if (!notifDropdown) return;
    const unreadCount = notifications.filter(n => n.unread).length;
    if (notifCountEl) {
      notifCountEl.textContent = unreadCount;
      notifCountEl.style.display = unreadCount > 0 ? 'flex' : 'none';
    }

    notifDropdown.innerHTML = `
      <div class="dropdown-head">
        <strong>Notifications (${unreadCount} new)</strong>
        <button class="dropdown-link-btn" id="markAllReadBtn">Mark all read</button>
      </div>
      <div>
        ${notifications.map(n => `
          <div class="notif-item ${n.unread ? 'unread' : ''}" data-notif-id="${n.id}">
            <span class="notif-dot"></span>
            <div>
              <div class="notif-text">${n.text}</div>
              <div class="notif-time">${n.time}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="dropdown-head" style="border-top:1px solid #eef2f7;border-bottom:none;justify-content:center;">
        <button class="dropdown-link-btn" id="viewAllFollowupsNotifBtn">View All Follow-ups →</button>
      </div>
    `;

    document.getElementById('markAllReadBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      notifications.forEach(n => { n.unread = false; });
      renderNotifications();
      showToast('All notifications marked as read');
    });

    document.getElementById('viewAllFollowupsNotifBtn')?.addEventListener('click', () => {
      notifDropdown.classList.remove('open');
      switchView('followups');
    });

    notifDropdown.querySelectorAll('[data-notif-id]').forEach(item => {
      item.addEventListener('click', () => {
        const id = Number(item.getAttribute('data-notif-id'));
        const notif = notifications.find(x => x.id === id);
        if (notif) {
          notif.unread = false;
          renderNotifications();
          notifDropdown.classList.remove('open');
          notif.action();
        }
      });
    });
  }

  function renderUserDropdown() {
    if (!userDropdown) return;
    const authUser = window.AyushUserManagement?.getCurrentUser?.() || null;
    const displayName = authUser ? authUser.full_name : (document.getElementById('headerUserName')?.textContent || 'Sign In');
    const displayRole = authUser ? authUser.role_name : (document.getElementById('headerUserOrg')?.textContent || 'AyushDoc+ CRM');
    const displayEmail = authUser ? authUser.email : 'Not signed in';

    const canUM = canAccessView('user-management');
    const canTeam = canAccessView('team');
    const canSettings = canAccessView('settings');

    userDropdown.innerHTML = `
      <div class="dropdown-head" style="flex-direction:column;align-items:flex-start;gap:2px;">
        <strong>${displayName} — ${displayRole}</strong>
        <span style="font-size:11.5px;color:#64748b;">${displayEmail}</span>
      </div>
      ${authUser ? `
        <button class="menu-list-item" id="umProfileMenuBtn">👤 My Account &amp; Security</button>
        ${canUM ? `<button class="menu-list-item" id="umManageMenuBtn">🛡️ User Management</button>` : ''}
        ${canTeam ? `<button class="menu-list-item" id="teamMenuBtn">👥 Team &amp; Roles</button>` : ''}
        ${canSettings ? `<button class="menu-list-item" id="wabaSettingsMenuBtn">⚙️ WABA &amp; CRM Settings</button>` : ''}
        <button class="menu-list-item danger" id="signOutMenuBtn">🚪 Sign Out</button>
      ` : `
        <button class="menu-list-item" id="umSignInMenuBtn">🔐 Sign In / Setup Admin</button>
      `}
    `;

    document.getElementById('umProfileMenuBtn')?.addEventListener('click', () => {
      userDropdown.classList.remove('open');
      window.AyushUserManagement?.setActiveTab('profile');
      switchView('user-management');
    });
    document.getElementById('umManageMenuBtn')?.addEventListener('click', () => {
      userDropdown.classList.remove('open');
      window.AyushUserManagement?.setActiveTab('users');
      switchView('user-management');
    });
    document.getElementById('umSignInMenuBtn')?.addEventListener('click', () => {
      userDropdown.classList.remove('open');
      window.location.hash = '#login';
      switchView('login');
    });
    document.getElementById('teamMenuBtn')?.addEventListener('click', () => {
      userDropdown.classList.remove('open');
      switchView('team');
    });
    document.getElementById('wabaSettingsMenuBtn')?.addEventListener('click', () => {
      userDropdown.classList.remove('open');
      switchView('settings');
    });
    document.getElementById('signOutMenuBtn')?.addEventListener('click', async () => {
      userDropdown.classList.remove('open');
      if (window.AyushUserManagement?.logout) {
        await window.AyushUserManagement.logout();
      }
      window.location.hash = '#login';
      switchView('login');
    });
  }

  renderNotifications();
  renderUserDropdown();
  window.addEventListener('ayush-auth-changed', renderUserDropdown);

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown?.classList.remove('open');
    notifDropdown?.classList.toggle('open');
  });

  userProfileBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown?.classList.remove('open');
    userDropdown?.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-wrap')) {
      notifDropdown?.classList.remove('open');
      userDropdown?.classList.remove('open');
    }
  });

  // ---- WHATSAPP CONNECTED STATUS MODAL ----
  function openWabaStatusModal() {
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3 style="display:flex;align-items:center;gap:8px;">
          <span style="width:22px;height:22px;display:inline-flex;">${waSvgIcon}</span>
          <span>WhatsApp Business API Status</span>
        </h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:14px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:14px;font-weight:800;color:#15803d;">● Connected &amp; Active</div>
          <div style="font-size:12px;color:#334155;margin-top:2px;">WABA ID: <strong>1668505274797804</strong></div>
        </div>
        <button type="button" class="filter-tab" id="copyWabaIdBtn" style="background:#ffffff;">📋 Copy ID</button>
      </div>
      <div class="form-group">
        <label>Verified Business WhatsApp Number</label>
        <input type="text" id="wabaConnectedPhone" value="+91 98470 99880" />
      </div>
      <div class="form-group">
        <label>Send Quick Test Message to Any WhatsApp Number</label>
        <div style="display:flex;gap:8px;">
          <input type="text" id="wabaTestPhone" placeholder="+91 98470 11223" value="+91 98470 11223" style="flex:1;" />
          <button type="button" class="btn btn-whatsapp" id="sendTestWaBtn">Test on WhatsApp</button>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="openFullWabaSettingsBtn">Full Settings</button>
        <button type="button" class="btn btn-primary" id="closeWabaModalBtn">Done</button>
      </div>
    `;
    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('closeWabaModalBtn').onclick = closeModal;
    document.getElementById('copyWabaIdBtn').onclick = () => {
      navigator.clipboard?.writeText('1668505274797804');
      showToast('Copied WABA ID: 1668505274797804');
    };
    document.getElementById('openFullWabaSettingsBtn').onclick = () => {
      closeModal();
      switchView('settings');
    };
    document.getElementById('sendTestWaBtn').onclick = () => {
      const target = document.getElementById('wabaTestPhone').value.trim();
      closeModal();
      openDirectWhatsAppModal('Partner Test Contact', target);
    };
  }

  // ---- ADMIN PROFILE / SWITCH ACCOUNT MODAL ----
  function openEditAdminProfileModal(isSwitch = false) {
    const currName = document.getElementById('headerUserName')?.textContent || 'Admin';
    const currOrg = document.getElementById('headerUserOrg')?.textContent || 'AyushDoc';

    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>${isSwitch ? 'Switch CRM Account' : 'Edit Admin Profile'}</h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="adminProfileForm">
        <div class="form-group">
          <label>User / Admin Name *</label>
          <input type="text" name="adminName" value="${currName}" required />
        </div>
        <div class="form-group">
          <label>Organization / Role Label *</label>
          <input type="text" name="adminOrg" value="${currOrg}" required />
        </div>
        <div class="form-group">
          <label>Official WhatsApp Support Number</label>
          <input type="text" name="adminPhone" value="+91 98470 99880" />
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">Save Profile</button>
        </div>
      </form>
    `;
    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    document.getElementById('adminProfileForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const newName = fd.get('adminName').toString().trim() || 'Admin';
      const newOrg = fd.get('adminOrg').toString().trim() || 'AyushDoc';
      const initials = newName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'AD';

      document.getElementById('headerUserName').textContent = newName;
      document.getElementById('headerUserOrg').textContent = newOrg;
      document.getElementById('headerUserAvatar').textContent = initials;
      renderUserDropdown();
      closeModal();
      showToast(`Updated profile to ${newName} (${newOrg})`);
    };
  }

  // ---- GLOBAL SEARCH BAR & LIVE RESULTS DROPDOWN ----
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const globalSearchDropdown = document.getElementById('globalSearchDropdown');
  const globalSearchBox = document.getElementById('globalSearchBox');

  function renderGlobalSearchDropdown(query = '') {
    if (!globalSearchDropdown) return;
    const q = query.trim();

    if (clearSearchBtn) {
      clearSearchBtn.style.display = q.length > 0 ? 'inline-flex' : 'none';
    }

    const matchedPartners = q
      ? state.partners.filter(p => matchesPartnerQuery(p, q))
      : state.partners.slice(0, 5);

    const matchedCampaigns = q
      ? state.campaigns.filter(c =>
          c.title.toLowerCase().includes(q.toLowerCase()) ||
          c.segment.toLowerCase().includes(q.toLowerCase()) ||
          c.date.toLowerCase().includes(q.toLowerCase())
        )
      : [];

    const matchedTeam = q
      ? state.team.filter(m =>
          m.name.toLowerCase().includes(q.toLowerCase()) ||
          m.role.toLowerCase().includes(q.toLowerCase()) ||
          m.region.toLowerCase().includes(q.toLowerCase())
        )
      : [];

    const totalMatches = matchedPartners.length + matchedCampaigns.length + matchedTeam.length;

    let html = `
      <div class="search-quick-chips">
        <button type="button" class="search-chip" data-quick-q="Doctors">🩺 Doctors</button>
        <button type="button" class="search-chip" data-quick-q="Clinics">🏥 Clinics</button>
        <button type="button" class="search-chip" data-quick-q="Hospitals">🏢 Hospitals</button>
        <button type="button" class="search-chip" data-quick-q="New Lead">🔥 New Leads</button>
        <button type="button" class="search-chip" data-quick-q="Interested">🤝 Interested</button>
        <button type="button" class="search-chip" data-quick-q="Today">📅 Today's Follow-ups</button>
      </div>
    `;

    if (q && totalMatches === 0) {
      html += `
        <div class="search-empty">
          No doctors, clinics, hospitals, or leads found for "<strong>${q}</strong>".
          <div style="margin-top:8px;">
            <button type="button" class="btn btn-primary" id="searchAddNewPartnerBtn" style="padding:6px 12px;font-size:12px;">+ Add "${q}" as New Partner</button>
          </div>
        </div>
      `;
    } else {
      if (matchedPartners.length > 0) {
        html += `<div class="search-group-title">${q ? `Matching Partners & Leads (${matchedPartners.length})` : 'Recent Partners & Leads'}</div>`;
        html += matchedPartners.slice(0, 6).map(p => `
          <div class="search-result-item" data-search-partner="${p.name}" data-search-type="${p.type}">
            <div class="search-result-left">
              <div class="avatar-circle ${p.color}" style="width:32px;height:32px;font-size:11.5px;">${p.initials}</div>
              <div style="min-width:0;">
                <div class="search-result-name">${p.name}</div>
                <div class="search-result-sub">${p.type.slice(0, -1)} • ${p.specialty} • ${p.city} • ${p.phone}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <span class="status-badge ${p.badge}" style="font-size:10.5px;padding:3px 8px;">${p.status}</span>
              <button type="button" class="wa-action-btn" style="padding:4px 9px;font-size:11.5px;" data-wa="${p.name}" data-wa-phone="${p.phone}">
                ${waSvgIcon}
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        `).join('');
      }

      if (matchedCampaigns.length > 0) {
        html += `<div class="search-group-title">WhatsApp Campaigns (${matchedCampaigns.length})</div>`;
        html += matchedCampaigns.slice(0, 3).map(c => `
          <div class="search-result-item" data-search-view="campaigns">
            <div class="search-result-left">
              <div class="campaign-icon-circle" style="width:32px;height:32px;">📣</div>
              <div style="min-width:0;">
                <div class="search-result-name">${c.title}</div>
                <div class="search-result-sub">${c.segment} • ${c.date} • Sent: ${c.sent.toLocaleString()}</div>
              </div>
            </div>
            <span class="status-badge badge-completed" style="font-size:10.5px;">${c.status}</span>
          </div>
        `).join('');
      }

      if (matchedTeam.length > 0) {
        html += `<div class="search-group-title">Team Members (${matchedTeam.length})</div>`;
        html += matchedTeam.slice(0, 3).map(m => `
          <div class="search-result-item" data-search-view="team">
            <div class="search-result-left">
              <div class="avatar-circle ${m.color}" style="width:32px;height:32px;font-size:11.5px;">${m.initials.toUpperCase()}</div>
              <div style="min-width:0;">
                <div class="search-result-name">${m.name}</div>
                <div class="search-result-sub">${m.role} • ${m.region}</div>
              </div>
            </div>
            <span class="status-badge badge-completed" style="font-size:10.5px;">${m.active}</span>
          </div>
        `).join('');
      }

      if (q) {
        html += `
          <div style="padding:8px 14px 2px;text-align:center;border-top:1px solid #eef2f7;">
            <button type="button" class="dropdown-link-btn" id="viewAllSearchMatchesBtn">View all ${matchedPartners.length} matching partners in table →</button>
          </div>
        `;
      }
    }

    globalSearchDropdown.innerHTML = html;
    globalSearchDropdown.classList.add('open');

    // Quick filter chips inside search dropdown
    globalSearchDropdown.querySelectorAll('[data-quick-q]').forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const chipQ = chip.getAttribute('data-quick-q');
        globalSearchInput.value = chipQ;
        state.pagination.partnersPage = 1;
        renderGlobalSearchDropdown(chipQ);
        switchView('partners-all', chipQ);
      });
    });

    // Clicking a partner row in the search dropdown
    globalSearchDropdown.querySelectorAll('[data-search-partner]').forEach(row => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-wa]')) return;
        const pName = row.getAttribute('data-search-partner');
        globalSearchDropdown.classList.remove('open');
        state.pagination.partnersPage = 1;
        switchView('partners-all', pName);
      });
    });

    // Clicking a campaign or team row in the search dropdown
    globalSearchDropdown.querySelectorAll('[data-search-view]').forEach(row => {
      row.addEventListener('click', () => {
        const target = row.getAttribute('data-search-view');
        globalSearchDropdown.classList.remove('open');
        switchView(target);
      });
    });

    document.getElementById('viewAllSearchMatchesBtn')?.addEventListener('click', () => {
      globalSearchDropdown.classList.remove('open');
      state.pagination.partnersPage = 1;
      switchView('partners-all', q);
    });

    document.getElementById('searchAddNewPartnerBtn')?.addEventListener('click', () => {
      globalSearchDropdown.classList.remove('open');
      openAddPartnerModal();
      const nameInput = modalContent.querySelector('input[name="name"]');
      if (nameInput) nameInput.value = q;
    });
  }

  globalSearchInput?.addEventListener('focus', () => {
    renderGlobalSearchDropdown(globalSearchInput.value);
  });

  globalSearchInput?.addEventListener('input', (e) => {
    const q = e.target.value;
    state.pagination.partnersPage = 1;
    renderGlobalSearchDropdown(q);
    if (q.trim().length > 0) {
      switchView('partners-all', q.trim());
    } else if (state.currentView === 'partners-all') {
      renderPartnersView('All', '');
    }
  });

  globalSearchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      globalSearchDropdown?.classList.remove('open');
      const q = globalSearchInput.value.trim();
      state.pagination.partnersPage = 1;
      switchView('partners-all', q);
    } else if (e.key === 'Escape') {
      globalSearchDropdown?.classList.remove('open');
    }
  });

  clearSearchBtn?.addEventListener('click', () => {
    globalSearchInput.value = '';
    clearSearchBtn.style.display = 'none';
    globalSearchDropdown?.classList.remove('open');
    state.pagination.partnersPage = 1;
    if (state.currentView === 'partners-all') {
      renderPartnersView('All', '');
    }
    globalSearchInput.focus();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#globalSearchBox')) {
      globalSearchDropdown?.classList.remove('open');
    }
  });

  // ---- MODALS FOR TOP 3 BUTTONS ----
  function closeModal() {
    modalBackdrop.style.display = 'none';
    modalContent.classList.remove('modal-wide');
  }

  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop?.style.display === 'flex') {
      closeModal();
    }
  });

  function openAddPartnerModal() {
    if (!state.isAdmin) {
      showToast('Only Admin / Super Admin can add and assign fresh leads.');
      return;
    }
    const defaultAssigneeId = state.uploadAssignUserId
      || (state.salespeople.find(u => u.role_slug !== 'super_admin' && u.role_slug !== 'admin')?.id || state.salespeople[0]?.id || '');

    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>Add &amp; Assign Fresh Lead</h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="addPartnerForm">
        <div class="form-group">
          <label>Assign To Sales Person *</label>
          <select name="assigned_user_id" required>
            ${state.salespeople.map(u => `
              <option value="${u.id}" ${String(defaultAssigneeId) === String(u.id) ? 'selected' : ''}>
                ${escHtml(u.full_name)} (${escHtml(u.role_name)} — ${escHtml(u.email)})
              </option>
            `).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Partner Name *</label>
          <input type="text" name="name" placeholder="e.g. Dr. Nair / Prana Ayurveda Clinic" required />
        </div>
        <div class="form-group">
          <label>Partner Category *</label>
          <select name="type">
            <option value="Doctors">Doctor</option>
            <option value="Clinics">Clinic</option>
            <option value="Hospitals">Hospital</option>
          </select>
        </div>
        <div class="form-group">
          <label>System of Medicine / Specialty *</label>
          <input type="text" name="specialty" placeholder="e.g. Ayurveda, Homeopathy, Siddha" required />
        </div>
        <div class="form-group">
          <label>City / Location *</label>
          <input type="text" name="city" placeholder="e.g. Trivandrum, Kochi, Kozhikode" required />
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" name="email" placeholder="e.g. partner@ayushhealth.in" />
        </div>
        <div class="form-group">
          <label>WhatsApp / Phone Number *</label>
          <input type="text" name="phone" placeholder="+91 98470 00000" value="+91 " required />
        </div>
        <div class="modal-actions modal-actions-split">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <div class="modal-actions-right">
            <button type="submit" class="btn btn-primary" data-send-wa="false">Save &amp; Assign</button>
            <button type="submit" class="btn btn-whatsapp" id="saveAndWaBtn">Save &amp; WhatsApp</button>
          </div>
        </div>
      </form>
    `;
    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    let openWaAfterSave = false;
    document.getElementById('saveAndWaBtn').onclick = () => {
      openWaAfterSave = true;
    };

    document.getElementById('addPartnerForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = fd.get('name').toString().trim();
      const email = fd.get('email') ? fd.get('email').toString().trim() : '';
      const type = fd.get('type').toString();
      const specialty = fd.get('specialty').toString().trim();
      const city = fd.get('city').toString().trim();
      const phone = fd.get('phone').toString().trim();
      const assigned_user_id = fd.get('assigned_user_id') ? Number(fd.get('assigned_user_id')) : null;

      try {
        const out = await fetchJson('/api/crm/leads', {
          method: 'POST',
          body: JSON.stringify({
            name,
            email,
            type,
            specialty,
            city,
            phone,
            assigned_user_id,
            status: 'New Lead',
            followup: 'Today, 5:00 PM',
            leadSource: 'Manual Entry'
          })
        });
        await loadScopedLeadsFromServer();
        closeModal();
        showToast(out.message || `Added ${name}!`);
        if (openWaAfterSave) openDirectWhatsAppModal(name, phone);
      } catch (err) {
        showToast(err.message || 'Could not save lead.');
      }
    };
  }

  function openNewFollowupModal() {
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>Schedule New Follow-up</h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="newFollowupForm">
        <div class="form-group">
          <label>Quick Select Existing Partner (Optional)</label>
          <select id="followupExistingSelect">
            <option value="">-- Or type a new partner below --</option>
            ${state.partners.map(p => `<option value="${p.id}">${p.name} (${p.specialty} • ${p.city})</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Partner / Doctor / Clinic Name *</label>
          <input type="text" name="name" id="fuNameInput" placeholder="e.g. Dr. Meera Varma" required />
        </div>
        <div class="form-group">
          <label>Specialty &amp; City *</label>
          <input type="text" name="sub" id="fuSubInput" placeholder="e.g. Ayurveda • Thrissur" required />
        </div>
        <div class="form-group">
          <label>WhatsApp / Phone Number *</label>
          <input type="text" name="phone" id="fuPhoneInput" value="+91 98470 99000" required />
        </div>
        <div class="form-group">
          <label>Follow-up Date &amp; Time *</label>
          ${renderScrollTimePickerHTML('newFuPicker', 'time', 'Tomorrow, 11:30 AM')}
        </div>
        <div class="form-group">
          <label>Lead Stage</label>
          <select name="status" id="fuStatusInput">
            <option value="Interested">Interested</option>
            <option value="Contacted">Contacted</option>
            <option value="Meeting">Meeting</option>
            <option value="New Lead">New Lead</option>
          </select>
        </div>
        <div class="modal-actions modal-actions-split">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <div class="modal-actions-right">
            <button type="submit" class="btn btn-primary">Schedule Follow-up</button>
            <button type="submit" class="btn btn-whatsapp" id="scheduleAndWaBtn">Schedule &amp; WhatsApp</button>
          </div>
        </div>
      </form>
    `;
    modalBackdrop.style.display = 'flex';
    initScrollTimePicker('newFuPicker', 'Tomorrow, 11:30 AM');
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    const existingSel = document.getElementById('followupExistingSelect');
    existingSel?.addEventListener('change', (e) => {
      const pid = Number(e.target.value);
      const found = state.partners.find(x => x.id === pid);
      if (found) {
        document.getElementById('fuNameInput').value = found.name;
        document.getElementById('fuSubInput').value = `${found.specialty} • ${found.city}`;
        document.getElementById('fuPhoneInput').value = found.phone;
      }
    });

    let sendWaReminder = false;
    document.getElementById('scheduleAndWaBtn').onclick = () => {
      sendWaReminder = true;
    };

    document.getElementById('newFollowupForm').onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = fd.get('name').toString().trim();
      const sub = fd.get('sub').toString().trim();
      const phone = fd.get('phone').toString().trim();
      const parts = sub.split('•').map(s => s.trim());
      const specialty = parts[0] || sub;
      const city = parts[1] || 'Kerala';
      const time = fd.get('time').toString().trim();
      const status = fd.get('status').toString();
      const initials = name.replace(/^Dr\.\s*/i, '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'FU';
      const badgeMap = {
        'Interested': 'badge-interested',
        'Contacted': 'badge-contacted',
        'Meeting': 'badge-meeting',
        'New Lead': 'badge-newlead'
      };

      const cleanPhoneFu = phone.replace(/[^0-9]/g, '');
      const existing = state.partners.find(p => {
        const sameName = p.name.trim().toLowerCase() === name.toLowerCase();
        const pDigits = (p.phone || '').replace(/[^0-9]/g, '');
        const samePhone = cleanPhoneFu.length >= 7 && pDigits === cleanPhoneFu;
        return sameName || samePhone;
      });
      if (existing) {
        existing.followup = time;
        existing.status = status;
        existing.badge = badgeMap[status] || 'badge-interested';
        existing.phone = phone;
      } else {
        state.partners.unshift(normalizePartner({
          id: Date.now(),
          initials,
          color: 'avatar-blue',
          name,
          type: 'Doctors',
          specialty,
          city,
          phone,
          status,
          badge: badgeMap[status] || 'badge-interested',
          followup: time,
          leadSource: 'Follow-up Schedule',
          createdDate: todayISO()
        }, 0));
      }

      persistState();
      syncDashboardCounts();

      state.pagination.followupsPage = 1;
      state.pagination.dashFollowupsPage = 1;
      renderDashboardFollowups();
      closeModal();
      showToast(`Scheduled follow-up with ${name} (${time})`);
      if (state.currentView === 'followups') renderFollowupsView();

      if (sendWaReminder) {
        openDirectWhatsAppModal(name, phone);
      }
    };
  }

  function openWaCampaignModal(prefillTitle = '', prefillSegment = 'Doctors', prefillTemplate = '') {
    const safeTitle = typeof prefillTitle === 'string' ? prefillTitle : '';
    const defaultTpl = prefillTemplate || 'Namaste {{1}}, join AyushDoc+ Partner Network to digitize appointments & patient records. Contact our WhatsApp desk at +91 98470 99880 or reply YES for a 5-min demo.';
    modalContent.innerHTML = `
      <div class="modal-header">
        <h3>Launch WhatsApp Campaign</h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="waCampaignForm">
        <div class="form-group">
          <label>Campaign Title *</label>
          <input type="text" name="title" value="${safeTitle}" placeholder="e.g. Kerala Ayurveda Summit Invite" required />
        </div>
        <div class="form-group">
          <label>Target Partner Segment *</label>
          <select name="segment">
            <option value="Doctors" ${prefillSegment === 'Doctors' ? 'selected' : ''}>Doctors (${state.counts.doctors.toLocaleString()} recipients)</option>
            <option value="Clinics" ${prefillSegment === 'Clinics' ? 'selected' : ''}>Clinics (${state.counts.clinics.toLocaleString()} recipients)</option>
            <option value="Hospitals" ${prefillSegment === 'Hospitals' ? 'selected' : ''}>Hospitals (${state.counts.hospitals.toLocaleString()} recipients)</option>
            <option value="All Partners" ${prefillSegment === 'All Partners' ? 'selected' : ''}>All Partners (${state.counts.total.toLocaleString()} recipients)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Share Official WhatsApp Helpline Number in Campaign</label>
          <input type="text" name="sharePhone" id="campSharePhone" value="+91 98470 99880" />
        </div>
        <div class="form-group">
          <label>Approved WABA Template</label>
          <textarea name="template" id="campTemplateText" rows="3">${defaultTpl}</textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <button type="submit" class="btn btn-whatsapp">Launch Campaign via WhatsApp API</button>
        </div>
      </form>
    `;
    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    document.getElementById('waCampaignForm').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const title = fd.get('title').toString().trim();
      const segment = fd.get('segment').toString();
      const template = fd.get('template')?.toString() || '';

      try {
        const out = await fetchJson('/api/crm/campaigns', {
          method: 'POST',
          body: JSON.stringify({ title, segment, template })
        });
        state.pagination.campaignsPage = 1;
        state.pagination.dashCampaignsPage = 1;
        await loadScopedLeadsFromServer();
        closeModal();
        showToast(out.message || `WhatsApp Campaign "${title}" launched!`);
      } catch (err) {
        showToast(err.message || 'Could not launch campaign.');
      }
    };
  }

  // ---- DIRECT WHATSAPP MESSAGE & NUMBER SHARING MODAL ----
  function openDirectWhatsAppModal(partnerName, partnerPhone) {
    const partnerObj = state.partners.find(p => p.name === partnerName);
    const defaultPhone = partnerPhone || partnerObj?.phone || '+91 98470 11223';
    const defaultShareNumber = '+91 98470 99880';

    modalContent.innerHTML = `
      <div class="modal-header">
        <h3 style="display:flex;align-items:center;gap:8px;">
          <span style="width:22px;height:22px;display:inline-flex;">${waSvgIcon}</span>
          <span>Send WhatsApp Message</span>
        </h3>
        <button class="modal-close" id="closeModalBtn">✕</button>
      </div>
      <form id="directWaForm">
        <div class="form-group">
          <label>Partner / Recipient Name</label>
          <input type="text" id="waRecipName" value="${partnerName}" readonly style="background:#f8fafc;font-weight:700;" />
        </div>
        <div class="form-group">
          <label>Recipient WhatsApp Number *</label>
          <input type="text" id="waRecipPhone" value="${defaultPhone}" placeholder="+91 98470 00000" required />
        </div>
        <div class="form-group">
          <label>WhatsApp Number to Share in Message (Contact / Support Number)</label>
          <div class="share-num-row">
            <input type="text" id="waSharePhone" value="${defaultShareNumber}" placeholder="Enter WhatsApp number to share..." style="flex:1;min-width:0;" />
            <button type="button" class="filter-tab" id="insertShareNumBtn" style="white-space:nowrap;background:#eff6ff;color:#0b57d0;border-color:#bfdbfe;">+ Insert Number</button>
          </div>
        </div>
        <div class="form-group">
          <label>Quick Message Templates</label>
          <div class="template-chips">
            <button type="button" class="template-chip" data-tpl="share-num">📲 Share WhatsApp Number</button>
            <button type="button" class="template-chip" data-tpl="onboard">🤝 Onboarding Invite</button>
            <button type="button" class="template-chip" data-tpl="followup">📅 Follow-up Reminder</button>
          </div>
          <textarea id="waMessageText" rows="4" required>Namaste ${partnerName}, greetings from AyushDoc+ Partner CRM! You can reach our dedicated Partner Onboarding desk directly on WhatsApp at ${defaultShareNumber} (https://wa.me/${defaultShareNumber.replace(/[^0-9]/g, '')}) for quick verification and support.</textarea>
        </div>
        <div class="modal-actions modal-actions-split">
          <button type="button" class="btn btn-outline" id="cancelModalBtn">Cancel</button>
          <div class="modal-actions-right">
            <button type="button" class="btn btn-primary" id="sendViaWabaBtn">Send via CRM API</button>
            <button type="submit" class="btn btn-whatsapp">Open WhatsApp &amp; Send</button>
          </div>
        </div>
      </form>
    `;

    modalBackdrop.style.display = 'flex';
    document.getElementById('closeModalBtn').onclick = closeModal;
    document.getElementById('cancelModalBtn').onclick = closeModal;

    const shareInput = document.getElementById('waSharePhone');
    const msgBox = document.getElementById('waMessageText');
    const recipPhoneInput = document.getElementById('waRecipPhone');

    // Insert shared WhatsApp number into message textarea
    document.getElementById('insertShareNumBtn').onclick = () => {
      const num = shareInput.value.trim();
      const cleanNum = num.replace(/[^0-9]/g, '');
      const waLink = cleanNum ? ` (https://wa.me/${cleanNum})` : '';
      msgBox.value = msgBox.value.trim() + `\n📲 Connect on WhatsApp: ${num}${waLink}`;
      msgBox.focus();
      showToast(`Inserted WhatsApp number ${num} into message!`);
    };

    // Template chips
    modalContent.querySelectorAll('[data-tpl]').forEach(chip => {
      chip.addEventListener('click', () => {
        const tpl = chip.getAttribute('data-tpl');
        const num = shareInput.value.trim();
        const cleanNum = num.replace(/[^0-9]/g, '');
        if (tpl === 'share-num') {
          msgBox.value = `Namaste ${partnerName}, greetings from AyushDoc+ Partner CRM! Please save & message our official WhatsApp number ${num} (https://wa.me/${cleanNum}) for direct partner assistance.`;
        } else if (tpl === 'onboard') {
          msgBox.value = `Namaste ${partnerName}, we invite you to join the AyushDoc+ Partner Network. For instant onboarding support, WhatsApp us at ${num} (https://wa.me/${cleanNum}).`;
        } else if (tpl === 'followup') {
          msgBox.value = `Namaste ${partnerName}, this is a friendly reminder regarding our scheduled AyushDoc+ follow-up. Feel free to message or share documents on our WhatsApp number: ${num}.`;
        }
      });
    });

    // Update message automatically if user edits the shared WhatsApp number
    shareInput.addEventListener('input', () => {
      const num = shareInput.value.trim();
      const cleanNum = num.replace(/[^0-9]/g, '');
      msgBox.value = `Namaste ${partnerName}, greetings from AyushDoc+ Partner CRM! You can reach our dedicated Partner Onboarding desk directly on WhatsApp at ${num} (https://wa.me/${cleanNum}) for quick verification and support.`;
    });

    // Send via CRM WABA API button
    document.getElementById('sendViaWabaBtn').onclick = () => {
      const updatedRecipPhone = recipPhoneInput.value.trim();
      if (partnerObj && updatedRecipPhone) {
        partnerObj.phone = updatedRecipPhone;
        persistState();
      }
      closeModal();
      showToast(`✅ WhatsApp message with contact number ${shareInput.value.trim()} sent to ${partnerName} (${updatedRecipPhone})!`);
      if (state.currentView !== 'dashboard') switchView(state.currentView);
    };

    // Open real WhatsApp (wa.me) with recipient number & message
    document.getElementById('directWaForm').onsubmit = (e) => {
      e.preventDefault();
      const updatedRecipPhone = recipPhoneInput.value.trim();
      if (partnerObj && updatedRecipPhone) {
        partnerObj.phone = updatedRecipPhone;
        persistState();
      }
      const cleanTargetPhone = updatedRecipPhone.replace(/[^0-9]/g, '');
      const encodedMsg = encodeURIComponent(msgBox.value.trim());
      const waUrl = `https://wa.me/${cleanTargetPhone}?text=${encodedMsg}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      closeModal();
      showToast(`💬 Opened WhatsApp chat for ${partnerName} (${updatedRecipPhone})!`);
      if (state.currentView !== 'dashboard') switchView(state.currentView);
    };
  }

  document.getElementById('openAddPartnerBtn')?.addEventListener('click', openAddPartnerModal);
  document.getElementById('openNewFollowupBtn')?.addEventListener('click', openNewFollowupModal);
  document.getElementById('openWaCampaignBtn')?.addEventListener('click', () => openWaCampaignModal());

  // Delegated WhatsApp & Quick Follow-up listeners
  document.body.addEventListener('click', (e) => {
    const fuBtn = e.target.closest('[data-edit-followup]');
    if (fuBtn) {
      openQuickFollowupModal(Number(fuBtn.getAttribute('data-edit-followup')));
      return;
    }
    const waBtn = e.target.closest('[data-wa]');
    if (waBtn) {
      const name = waBtn.getAttribute('data-wa');
      const phone = waBtn.getAttribute('data-wa-phone') || '';
      openDirectWhatsAppModal(name, phone);
    }
  });

  // Initialize User Management Module & Hash Routing (#user-management, #activate, #reset-password)
  if (window.AyushUserManagement) {
    window.AyushUserManagement.init({
      toastFn: showToast,
      modalBackdrop,
      modalContent,
    });
    const handleHashRoute = () => {
      const h = (window.location.hash || '').toLowerCase();
      if (h === '#login') {
        switchView('login');
      } else if (h === '#user-management' || h.startsWith('#activate') || h.startsWith('#reset-password')) {
        switchView('user-management');
      } else if (h === '#settings') {
        switchView('settings');
      } else if (h === '#campaigns') {
        switchView('campaigns');
      } else if (h === '#campaign-reports' || h === '#reports') {
        switchView('reports');
      } else if (h === '#automation') {
        switchView('automation');
      } else if (h === '#leads') {
        switchView('leads');
      } else if (h === '#leads-upload') {
        switchView('leads-upload');
      } else if (h === '#leads-reports') {
        switchView('leads-reports');
      } else if (h === '#settlements') {
        switchView('settlements');
      } else if (h === '#followups') {
        switchView('followups');
      } else if (h === '#team') {
        switchView('team');
      } else if (h === '#doctors') {
        switchView('doctors');
      } else if (h === '#clinics') {
        switchView('clinics');
      } else if (h === '#hospitals') {
        switchView('hospitals');
      } else if (h === '#partners' || h === '#partners-all') {
        switchView('partners-all');
      } else if (h === '#dashboard' || h === '') {
        switchView('dashboard');
      }
    };
    window.addEventListener('hashchange', handleHashRoute);
    handleHashRoute();
  }
});
