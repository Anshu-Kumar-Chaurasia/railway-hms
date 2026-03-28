/* =============================================
   RAILWAY HEALTH MANAGEMENT SYSTEM - SHARED JS
   ============================================= */

// ─── MOCK DATA ───────────────────────────────
const MockData = {
  patients: [
    { id: 'P001', name: 'Rajesh Kumar', age: 54, gender: 'M', train: '12302 - Howrah Rajdhani', seat: 'B4-32', bp: '148/92', pulse: 96, spo2: 96, temp: 99.2, status: 'warning', condition: 'Hypertension', doctor: 'Dr. Meera Sharma', phone: '9812345670', zone: 'Northern' },
    { id: 'P002', name: 'Sunita Devi', age: 67, gender: 'F', train: '12951 - Mumbai Rajdhani', seat: 'A1-08', bp: '180/110', pulse: 112, spo2: 91, temp: 100.4, status: 'critical', condition: 'Chest Pain', doctor: 'Dr. Arvind Mehta', phone: '9871234560', zone: 'Western' },
    { id: 'P003', name: 'Amit Singh', age: 32, gender: 'M', train: '12627 - Karnataka Express', seat: 'S5-14', bp: '120/80', pulse: 72, spo2: 99, temp: 98.6, status: 'stable', condition: 'Mild Fever', doctor: 'Dr. Priya Nair', phone: '9856781230', zone: 'Southern' },
    { id: 'P004', name: 'Kavitha Reddy', age: 45, gender: 'F', train: '12723 - Telangana Express', seat: 'C2-22', bp: '130/85', pulse: 82, spo2: 97, temp: 98.8, status: 'stable', condition: 'Diabetes Check', doctor: 'Dr. Meera Sharma', phone: '9876540123', zone: 'South Central' },
    { id: 'P005', name: 'Mohan Lal', age: 71, gender: 'M', train: '12004 - Shatabdi Express', seat: 'CC-17', bp: '160/100', pulse: 104, spo2: 93, temp: 101.0, status: 'critical', condition: 'Cardiac Distress', doctor: 'Dr. Arvind Mehta', phone: '9834512670', zone: 'Northern' },
    { id: 'P006', name: 'Priya Patel', age: 28, gender: 'F', train: '12009 - Shatabdi Express', seat: 'CC-05', bp: '118/76', pulse: 68, spo2: 100, temp: 98.2, status: 'stable', condition: 'Routine Check', doctor: 'Dr. Priya Nair', phone: '9998877665', zone: 'Western' },
  ],

  doctors: [
    { id: 'D001', name: 'Dr. Meera Sharma', spec: 'General Physician', zone: 'Northern', emp: 'EMP-2891', status: 'on-duty', patients: 12, shift: 'Morning', phone: '9811000001' },
    { id: 'D002', name: 'Dr. Arvind Mehta', spec: 'Cardiologist', zone: 'Western', emp: 'EMP-1942', status: 'on-duty', patients: 8, shift: 'Morning', phone: '9811000002' },
    { id: 'D003', name: 'Dr. Priya Nair', spec: 'General Physician', zone: 'Southern', emp: 'EMP-3301', status: 'on-duty', patients: 15, shift: 'Afternoon', phone: '9811000003' },
    { id: 'D004', name: 'Dr. Suresh Iyer', spec: 'Emergency Medicine', zone: 'Eastern', emp: 'EMP-4412', status: 'off-duty', patients: 0, shift: 'Night', phone: '9811000004' },
    { id: 'D005', name: 'Dr. Anita Das', spec: 'Pediatrician', zone: 'North Eastern', emp: 'EMP-5521', status: 'on-duty', patients: 6, shift: 'Morning', phone: '9811000005' },
  ],

  staff: [
    { id: 'S001', name: 'Ramesh Yadav', role: 'Paramedic', zone: 'Northern', emp: 'EMP-6631', status: 'on-duty', shift: 'Morning', phone: '9822000001' },
    { id: 'S002', name: 'Geeta Verma', role: 'Nurse', zone: 'Western', emp: 'EMP-7742', status: 'on-duty', shift: 'Morning', phone: '9822000002' },
    { id: 'S003', name: 'Anil Tiwari', role: 'Pharmacist', zone: 'Central', emp: 'EMP-8853', status: 'on-duty', shift: 'Afternoon', phone: '9822000003' },
    { id: 'S004', name: 'Shalini Gupta', role: 'Nurse', zone: 'Southern', emp: 'EMP-9964', status: 'off-duty', shift: 'Night', phone: '9822000004' },
  ],

  emergencies: [
    { id: 'E001', patient: 'Sunita Devi', train: '12951 - Mumbai Rajdhani', type: 'Cardiac Emergency', time: '08:32', status: 'active', priority: 'CRITICAL' },
    { id: 'E002', patient: 'Mohan Lal', train: '12004 - Shatabdi Express', type: 'Cardiac Distress', time: '09:14', status: 'active', priority: 'CRITICAL' },
    { id: 'E003', patient: 'Unknown Passenger', train: '12301 - Howrah Mail', type: 'Unconscious', time: '07:55', status: 'responding', priority: 'HIGH' },
    { id: 'E004', patient: 'Rajesh Kumar', train: '12302 - Howrah Rajdhani', type: 'Hypertension Crisis', time: '10:01', status: 'resolved', priority: 'MEDIUM' },
  ],

  facilities: [
    { name: 'Railway Hospital, New Delhi', type: 'Hospital', distance: '2.3 km', phone: '011-23410000', beds: 42, available: 8 },
    { name: 'Railway Dispensary, Sadar Bazaar', type: 'Dispensary', distance: '0.8 km', phone: '011-23411111', beds: 6, available: 3 },
    { name: 'CGHS Wellness Centre, Safdarjung', type: 'Wellness Centre', distance: '5.1 km', phone: '011-26198888', beds: 0, available: 0 },
    { name: 'Railway Ambulance Unit', type: 'Ambulance', distance: 'Mobile', phone: '1800-111-139', beds: 0, available: 0 },
  ],

  zones: ['Northern', 'Southern', 'Eastern', 'Western', 'Central', 'South Central', 'North Eastern', 'East Central', 'West Central', 'South Eastern'],

  medicines: [
    { name: 'Aspirin 75mg', qty: 500, threshold: 100, location: 'Store A' },
    { name: 'Metformin 500mg', qty: 320, threshold: 80, location: 'Store A' },
    { name: 'Amlodipine 5mg', qty: 85, threshold: 100, location: 'Store B' },
    { name: 'Paracetamol 500mg', qty: 1200, threshold: 200, location: 'Store B' },
    { name: 'Atenolol 50mg', qty: 45, threshold: 80, location: 'Store A' },
    { name: 'Metoprolol 25mg', qty: 210, threshold: 60, location: 'Store C' },
  ],

  announcements: [
    { id: 'A001', title: 'Summer Health Advisory', body: 'Heat-related illness cases are rising. All staff to ensure ORS packs are available at each station dispensary.', date: '2025-06-10', priority: 'high', by: 'CMO Office' },
    { id: 'A002', title: 'Training: CPR Refresher', body: 'Mandatory CPR refresher training for all Paramedics on 15th June 2025, 10:00 AM at Zone Training Centre.', date: '2025-06-08', priority: 'medium', by: 'HR Department' },
    { id: 'A003', title: 'Medicine Indent Deadline', body: 'Monthly indent for medicines must be submitted by 20th June 2025. Contact the Pharmacist-in-Charge for forms.', date: '2025-06-07', priority: 'low', by: 'Pharmacy' },
  ]
};

// ─── SIMULATED REAL-TIME VITALS ───────────────
class VitalsSimulator {
  constructor() { this.intervals = {}; }

  start(patientId, callback) {
    this.intervals[patientId] = setInterval(() => {
      const p = MockData.patients.find(x => x.id === patientId);
      if (!p) return;
      const vitals = {
        bp: `${randomInt(p.status === 'critical' ? 150 : 115, p.status === 'critical' ? 185 : 145)}/${randomInt(p.status === 'critical' ? 95 : 70, p.status === 'critical' ? 115 : 90)}`,
        pulse: randomInt(p.status === 'critical' ? 95 : 60, p.status === 'critical' ? 130 : 85),
        spo2: randomInt(p.status === 'critical' ? 88 : 95, p.status === 'critical' ? 95 : 100),
        temp: (randomInt(p.status === 'critical' ? 990 : 976, p.status === 'critical' ? 1015 : 995) / 10).toFixed(1)
      };
      callback(vitals);
    }, 3000);
  }

  stop(patientId) {
    if (this.intervals[patientId]) {
      clearInterval(this.intervals[patientId]);
      delete this.intervals[patientId];
    }
  }

  stopAll() {
    Object.keys(this.intervals).forEach(k => clearInterval(this.intervals[k]));
    this.intervals = {};
  }
}

const vitalsSimulator = new VitalsSimulator();

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// ─── TIME ─────────────────────────────────────
function updateClock() {
  const el = document.getElementById('liveClock');
  if (el) el.textContent = new Date().toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// ─── TABS ─────────────────────────────────────
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const group = this.closest('[data-tab-group]') || this.closest('.tabs').parentElement;
      const target = this.dataset.tab;
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const content = group.querySelector(`[data-tab-content="${target}"]`);
      if (content) content.classList.add('active');
    });
  });
}

// ─── MODAL ────────────────────────────────────
function openModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.add('show'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('show'); document.body.style.overflow = ''; }
}

document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
    document.body.style.overflow = '';
  }
  if (e.target.classList.contains('modal-close') || e.target.dataset.dismiss === 'modal') {
    const modal = e.target.closest('.modal-overlay');
    if (modal) { modal.classList.remove('show'); document.body.style.overflow = ''; }
  }
});

// ─── TOAST ────────────────────────────────────
function showToast(msg, type = 'info', duration = 3500) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;';
    document.body.appendChild(container);
  }

  const colors = { info: '#4cc9f0', success: '#2ec4b6', warning: '#f4a261', error: '#e63946' };
  const icons = { info: '🔵', success: '✅', warning: '⚠️', error: '🚨' };

  const toast = document.createElement('div');
  toast.style.cssText = `
    background: #162032;
    border: 1px solid ${colors[type] || colors.info};
    border-left: 4px solid ${colors[type] || colors.info};
    border-radius: 6px;
    padding: 12px 16px;
    color: #e8f4f8;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    max-width: 320px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    pointer-events: all;
    opacity: 0;
    transform: translateX(16px);
    transition: all 0.25s;
    display: flex; align-items: center; gap: 10px;
  `;
  toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(0)'; }, 10);
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(16px)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ─── NAV ACTIVE STATE ─────────────────────────
function setActiveNav() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    const href = item.getAttribute('href') || '';
    if (href && href.split('/').pop() === path) item.classList.add('active');
  });
}

// ─── LOGOUT ───────────────────────────────────
function logout() {
  if (confirm('Are you sure you want to logout?')) {
    window.location.href = 'index.html';
  }
}

// ─── SPARKLINE SVG ────────────────────────────
function drawSparkline(containerId, data, color = '#4cc9f0', height = 50) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const w = el.clientWidth || 200;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = height - ((v - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  });
  const path = `M${pts.join(' L')}`;
  el.innerHTML = `
    <svg viewBox="0 0 ${w} ${height}" xmlns="http://www.w3.org/2000/svg" class="sparkline" style="width:100%;height:${height}px">
      <defs>
        <linearGradient id="sg_${containerId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${path} L${w},${height} L0,${height} Z" fill="url(#sg_${containerId})"/>
      <path d="${path}" stroke="${color}" stroke-width="2" fill="none"/>
      <circle cx="${pts[pts.length-1].split(',')[0]}" cy="${pts[pts.length-1].split(',')[1]}" r="3" fill="${color}"/>
    </svg>`;
}

// ─── GENERATE SPARKLINE DATA ──────────────────
function generateVitalData(base, variance, count = 20) {
  return Array.from({ length: count }, () => base + (Math.random() - 0.5) * variance * 2);
}

// ─── INIT ON DOM READY ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  setActiveNav();
});
