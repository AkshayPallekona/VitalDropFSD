import { Storage } from '../lib/storage.js';
import { mockDonors, mockRequests, mockFeedback } from '../data/mockData.js';
import { getBloodGroupClass, formatDate } from '../lib/utils.js';

document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.admin-nav-item');
  const views = document.querySelectorAll('.admin-view');

  // Navigation logic
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      
      item.classList.add('active');
      document.getElementById('view-' + item.dataset.target).classList.add('active');
    });
  });

  // Data Loading
  let allDonors = [...Storage.getDonors(), ...mockDonors];
  let allReqs = [...Storage.getRequests(), ...mockRequests];
  let allFb = [...Storage.getFeedback(), ...mockFeedback];

  function loadDashboard() {
    const activeReqs = allReqs.filter(r => r.status !== 'fulfilled').length;
    const statsGrid = document.querySelector('.admin-stats-grid');
    
    statsGrid.innerHTML = `
      <div class="stat-box">
        <div class="stat-box-icon">
          <span class="stat-box-title">Total Donors</span>
          <i data-lucide="users"></i>
        </div>
        <span class="stat-box-value">${allDonors.length}</span>
        <div class="stat-box-trend"><i data-lucide="trending-up" style="display:inline-block; vertical-align:middle; width:14px; margin-right:4px;"></i>+12% vs last month</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-icon">
          <span class="stat-box-title">Active Requests</span>
          <i data-lucide="activity"></i>
        </div>
        <span class="stat-box-value">${activeReqs}</span>
        <div class="stat-box-trend" style="color:var(--color-warning)"><i data-lucide="alert-circle" style="display:inline-block; vertical-align:middle; width:14px; margin-right:4px;"></i>Urgent monitoring req.</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-icon">
          <span class="stat-box-title">Feedback Recd</span>
          <i data-lucide="message-square"></i>
        </div>
        <span class="stat-box-value">${allFb.length}</span>
        <div class="stat-box-trend"><i data-lucide="thumbs-up" style="display:inline-block; vertical-align:middle; width:14px; margin-right:4px;"></i>4.8 Avg Rating</div>
      </div>
    `;

    // Initialize Chart
    if(window.Chart) {
      const ctx = document.getElementById('registrationsChart');
      if (ctx && !window.adminChart) {
        window.adminChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'New Donors',
              data: [120, 190, 150, 220, 300, 450],
              borderColor: '#B22222',
              tension: 0.4,
              fill: true,
              backgroundColor: 'rgba(178, 34, 34, 0.05)',
              pointBackgroundColor: '#B22222'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
              x: { grid: { display: false } }
            }
          }
        });
      }
    } else {
      setTimeout(loadDashboard, 500); 
    }
  }

  function loadDonorsTable() {
    const tbody = document.querySelector('#donors-table tbody');
    let html = '';
    const sorted = [...allDonors].sort((a,b)=> new Date(b.registeredAt||0) - new Date(a.registeredAt||0)).slice(0,20);
    
    sorted.forEach(d => {
      const statusClass = d.availability === 'available' ? 'success' : 'muted';
      html += `
        <tr>
          <td><strong>${d.name}</strong><br><span style="color:var(--color-text-muted); font-size: 11px;">${d.phone}</span></td>
          <td><span class="badge ${getBloodGroupClass(d.bloodGroup)}">${d.bloodGroup}</span></td>
          <td>${d.city}</td>
          <td><span style="color:var(--color-${statusClass}); font-weight: 500; font-size: 11px; text-transform: uppercase;">
             <i data-lucide="${d.availability==='available'?'check-circle':'circle-off'}" style="width:12px;height:12px;display:inline-block;vertical-align:text-bottom"></i> ${d.availability}
             </span>
          </td>
          <td>
             <button class="btn-icon" aria-label="Edit"><i data-lucide="edit-2" style="width:16px;"></i></button>
             <button class="btn-icon danger" aria-label="Delete"><i data-lucide="trash-2" style="width:16px;"></i></button>
          </td>
        </tr>
      `;
    });
    tbody.innerHTML = html;
  }

  function loadRequestsTable() {
    const tbody = document.querySelector('#requests-table tbody');
    let html = '';
    const sorted = [...allReqs].sort((a,b)=> new Date(b.submittedAt||0) - new Date(a.submittedAt||0)).slice(0,20);
    
    sorted.forEach(r => {
      html += `
        <tr>
          <td><strong>${r.patientName}</strong><br><span style="color:var(--color-text-muted); font-size: 11px;">${r.city}</span></td>
          <td><span class="badge ${getBloodGroupClass(r.bloodGroup)}">${r.bloodGroup}</span></td>
          <td>${r.unitsRequired} Units</td>
          <td><span class="badge urgency-${r.urgency}">${r.urgency}</span></td>
          <td>
             <button class="btn-icon" aria-label="View Details"><i data-lucide="eye" style="width:16px;"></i></button>
             <button class="btn-icon" aria-label="Mark Complete" title="Mark Complete"><i data-lucide="check" style="width:16px;"></i></button>
          </td>
        </tr>
      `;
    });
    tbody.innerHTML = html;
  }

  function loadFeedbackTable() {
    const tbody = document.querySelector('#feedback-table tbody');
    let html = '';
    const sorted = [...allFb].sort((a,b)=> new Date(b.submittedAt||0) - new Date(a.submittedAt||0)).slice(0,20);
    
    sorted.forEach(f => {
      let stars = '';
      for(let i=0;i<f.rating;i++) stars += '★';
      html += `
        <tr>
          <td><strong>${f.name}</strong></td>
          <td><span class="badge badge-muted">${f.role}</span></td>
          <td style="color:#fbbf24; font-size:16px; letter-spacing: 2px;">${stars}</td>
          <td style="max-width:300px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${f.message}">${f.message}</td>
          <td style="color:var(--color-text-muted)">${formatDate(f.submittedAt)}</td>
        </tr>
      `;
    });
    tbody.innerHTML = html;
  }

  function init() {
    loadDashboard();
    loadDonorsTable();
    loadRequestsTable();
    loadFeedbackTable();
    
    setTimeout(() => {
      if(window.lucide) window.lucide.createIcons();
    }, 600);
  }

  init();
});
