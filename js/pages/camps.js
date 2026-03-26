import { mockCamps } from '../data/mockData.js';
import { createCountdown } from '../components/countdown.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('camps-container');

  function renderCamps() {
    let html = '';
    
    // Sort by date closest first (filtering only future camps, but mock data is future anyway)
    const sorted = [...mockCamps].sort((a,b) => new Date(a.date) - new Date(b.date));

    sorted.forEach((camp, index) => {
      const delay = `${index * 0.05}s`;
      const dateObj = new Date(camp.date);
      const day = dateObj.getDate();
      const month = dateObj.toLocaleString('default', { month: 'short' });
      const cid = `countdown-${camp.id}`;

      html += `
        <article class="card camp-card" aria-label="Camp: ${camp.name}" style="animation-delay: ${delay};">
          <div class="camp-banner">
            <i data-lucide="tent" class="camp-banner-icon"></i>
            <div class="camp-date-badge">
              <span>${month}</span>
              ${day}
            </div>
          </div>
          <div class="camp-content">
            <h3 class="camp-title">${camp.name}</h3>
            <p class="camp-organizer"><i data-lucide="building-2" style="width:14px"></i> Hosted by: ${camp.organizer}</p>
            
            <div class="camp-details">
              <div class="detail-item">
                <i data-lucide="map-pin"></i>
                <span>${camp.address}, ${camp.city}</span>
              </div>
              <div class="detail-item">
                <i data-lucide="clock"></i>
                <span>${camp.time}</span>
              </div>
            </div>

            <div class="camp-countdown-wrapper">
              <p>Starts In</p>
              <div id="${cid}"></div>
            </div>

            <div class="camp-actions">
              <button class="btn btn-primary btn-full register-camp-btn" data-camp="${camp.name}">
                <i data-lucide="calendar-plus"></i> Register for Camp
              </button>
            </div>
          </div>
        </article>
      `;
    });

    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons({ root: container });

    // Initialize countdowns
    sorted.forEach(camp => {
      const el = document.getElementById(`countdown-${camp.id}`);
      if (el) {
         const startTime = camp.time.split('-')[0].trim(); // e.g. "10:00 AM"
         const targetStr = `${camp.date} ${startTime}`;
         const targetDate = new Date(targetStr);
         
         if(isNaN(targetDate.getTime())) {
           // fallback
           const d = new Date(camp.date);
           d.setHours(9,0,0,0);
           createCountdown(d, el);
         } else {
           createCountdown(targetDate, el);
         }
      }
    });

    // Registration modal
    document.querySelectorAll('.register-camp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const campName = btn.getAttribute('data-camp');
        window.Modal.open(`
          <div class="camp-register-modal">
            <h2 style="margin-bottom:var(--space-sm)">Register for Camp</h2>
            <p style="color:var(--color-text-muted); margin-bottom:var(--space-lg)"><strong>${campName}</strong></p>
            <form id="camp-reg-form">
              <div class="form-group">
                <label>Full Name</label>
                <input type="text" class="form-control" required>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" class="form-control" maxlength="10" required>
              </div>
              <div class="form-group">
                <label>Blood Group</label>
                <select class="form-control" required>
                  <option value="">Select your group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary btn-full mt-3">Confirm Registration</button>
            </form>
          </div>
        `);

        document.getElementById('camp-reg-form').addEventListener('submit', (e) => {
           e.preventDefault();
           window.Modal.close();
           window.Toast.show({ type: 'success', title: 'Registered!', message: 'You are now registered for ' + campName + '. See you there!' });
        });
      });
    });
  }

  renderCamps();
});
