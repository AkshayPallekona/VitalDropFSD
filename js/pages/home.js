import { Storage } from '../lib/storage.js';
import { mockRequests } from '../data/mockData.js';
import { getBloodGroupClass } from '../lib/utils.js';
import { BLOOD_COMPATIBILITY } from '../data/bloodCompatibility.js';

function initTicker() {
  const allReqs = [...mockRequests, ...Storage.getRequests()];
  const urgentReqs = allReqs.filter(r => r.urgency === 'urgent' || r.urgency === 'critical');
  urgentReqs.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  const items = urgentReqs.slice(0, 10).map(r => `URGENT: ${r.bloodGroup} needed in ${r.city} | `);
  const track = document.getElementById('ticker-track');
  
  if (track && items.length > 0) {
    const fullText = items.join('') + items.join('');
    track.innerHTML = `<span class="ticker-item">${fullText}</span>`;
  } else if (track) {
    track.innerHTML = `<span class="ticker-item">No urgent requests at the moment.</span>`;
  }
}

function animateCounter(el, target, duration) {
  let startTimestamp = null;
  const initValue = 0;
  
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const currentVal = Math.floor(easeOutExpo * (target - initValue) + initValue);
    
    el.innerHTML = currentVal.toLocaleString('en-IN');
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function initCounters() {
  const section = document.querySelector('.stats-section');
  if (!section) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-number').forEach(el => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target, 2000);
        });
        observer.unobserve(section);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(section);
}

function initHowItWorks() {
  const steps = document.querySelectorAll('.step');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Find index of step for staggering
        const index = Array.from(steps).indexOf(entry.target);
        setTimeout(() => {
           entry.target.classList.add('step--visible');
        }, index * 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  steps.forEach(step => observer.observe(step));
}

function initBloodFinder() {
  const buttons = document.querySelectorAll('.blood-group-btn');
  const resultDiv = document.getElementById('compatibility-result');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const group = btn.getAttribute('data-group');
      const data = BLOOD_COMPATIBILITY[group];
      
      const canDonateToHTML = data.canDonateTo.map(g => `<span class="badge ${getBloodGroupClass(g)}">${g}</span>`).join('');
      const canReceiveFromHTML = data.canReceiveFrom.map(g => `<span class="badge ${getBloodGroupClass(g)}">${g}</span>`).join('');

      resultDiv.innerHTML = `
        <div class="compat-card card">
          <h4>Compatible Donors for ${group}</h4>
          <table class="compat-table">
            <tr><th>Can Donate To</th><th>Can Receive From</th></tr>
            <tr>
              <td>${canDonateToHTML}</td>
              <td>${canReceiveFromHTML}</td>
            </tr>
          </table>
          <a href="donors.html?group=${encodeURIComponent(group)}" class="btn btn-primary">Find ${group} donors near you →</a>
        </div>
      `;
      resultDiv.classList.add('show');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTicker();
  initCounters();
  initHowItWorks();
  initBloodFinder();
});
