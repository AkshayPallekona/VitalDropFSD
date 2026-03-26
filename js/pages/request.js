import { Storage } from '../lib/storage.js';
import { mockDonors, mockRequests } from '../data/mockData.js';
import { sleep, uid, getBloodGroupClass, getInitials, timeAgo } from '../lib/utils.js';
import { applyValidation } from '../lib/validation.js';
import { BLOOD_COMPATIBILITY } from '../data/bloodCompatibility.js';
import { generateSkeleton } from '../components/skeleton.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('request-form');
  const submitBtn = document.getElementById('req-submit-btn');
  const unitsDec = document.getElementById('units-dec');
  const unitsInc = document.getElementById('units-inc');
  const unitsInput = document.getElementById('units');
  const urgencyRadios = document.querySelectorAll('input[name="urgency"]');
  const feedList = document.getElementById('feed-list');
  const matchedSection = document.getElementById('matched-donors');
  const reqBloodGroup = document.getElementById('req-blood-group');
  const reqCity = document.getElementById('req-city');
  const urgencyError = document.getElementById('urgency-error');

  // Stepper logic
  unitsDec.addEventListener('click', () => {
    let val = parseInt(unitsInput.value, 10);
    if (val > 1) { unitsInput.value = val - 1; }
    unitsDec.disabled = (unitsInput.value <= 1);
    unitsInc.disabled = (unitsInput.value >= 10);
  });
  unitsInc.addEventListener('click', () => {
    let val = parseInt(unitsInput.value, 10);
    if (val < 10) { unitsInput.value = val + 1; }
    unitsDec.disabled = (unitsInput.value <= 1);
    unitsInc.disabled = (unitsInput.value >= 10);
  });
  unitsDec.disabled = true;

  // Urgency logic - update button text
  urgencyRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      if (radio.value === 'critical') {
        submitBtn.textContent = 'Submit Emergency Request';
        submitBtn.classList.remove('btn-primary');
        submitBtn.classList.add('btn-danger');
      } else {
        submitBtn.textContent = 'Submit Request';
        submitBtn.classList.remove('btn-danger');
        submitBtn.classList.add('btn-primary');
      }
      document.getElementById('urgency').classList.remove('is-error');
      urgencyError.classList.remove('visible');
    });
  });

  // Blur validation
  const inputs = form.querySelectorAll('input:not([type="radio"]), select, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => applyValidation(input));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;
    let firstInvalid = null;

    inputs.forEach(input => {
      const fieldValid = applyValidation(input);
      if (!fieldValid) {
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    const selectedUrgency = document.querySelector('input[name="urgency"]:checked');
    if (!selectedUrgency) {
      isValid = false;
      document.getElementById('urgency').classList.add('is-error');
      urgencyError.textContent = 'Please select an urgency level.';
      urgencyError.classList.add('visible');
      if (!firstInvalid) firstInvalid = urgencyRadios[0];
    }

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    submitBtn.classList.add('btn--loading');
    await sleep(800);

    const formData = {
      id: uid(),
      patientName: document.getElementById('patient-name').value.trim(),
      bloodGroup: reqBloodGroup.value,
      city: reqCity.value.trim(),
      hospital: document.getElementById('hospital').value.trim(),
      unitsRequired: parseInt(unitsInput.value, 10),
      phone: document.getElementById('req-phone').value.trim(),
      urgency: selectedUrgency.value,
      notes: document.getElementById('req-notes').value.trim(),
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    const success = Storage.saveRequest(formData);
    submitBtn.classList.remove('btn--loading');

    if (success) {
      window.Toast.show({ type: 'success', title: 'Request Submitted!', message: 'We are looking for matching donors.' });
      form.style.display = 'none'; // hide form, show matches
      await loadMatchedDonors(formData.bloodGroup, formData.city);
      loadFeed(); // Refresh feed to show new request
    } else {
      window.Toast.show({ type: 'error', title: 'Error', message: 'Failed to submit request.' });
    }
  });

  async function loadMatchedDonors(group, city) {
    matchedSection.style.display = 'block';
    matchedSection.innerHTML = `
      <h3>Matching Donors Found</h3>
      <p class="matching-info">Showing compatible donors for ${group} in ${city}</p>
      <div class="matched-list">${generateSkeleton(3)}</div>
    `;

    await sleep(1000);

    const allDonors = [...mockDonors, ...Storage.getDonors()];
    const compatibleGroups = BLOOD_COMPATIBILITY[group].canReceiveFrom;
    
    const matched = allDonors.filter(d => 
      d.availability === 'available' &&
      compatibleGroups.includes(d.bloodGroup) &&
      d.city.toLowerCase() === city.toLowerCase()
    );

    if (matched.length === 0) {
      matchedSection.innerHTML = `
        <h3>Matching Donors Found</h3>
        <p class="matching-info">Showing compatible donors for ${group} in ${city}</p>
        <div class="empty-state">
          <i data-lucide="users" class="empty-illustration"></i>
          <h3 class="empty-heading">No matching donors found right now</h3>
          <p class="empty-description">There are no available donors matching this criteria.</p>
          <a href="blood-banks.html" class="btn btn-primary">Try nearby blood banks →</a>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons({ root: matchedSection });
      return;
    }

    let listHtml = '<div class="matched-list donor-grid" style="grid-template-columns: 1fr;">';
    matched.forEach(d => {
      // Reusing donor card styles (will need donors.css loaded on this page)
      listHtml += `
        <article class="card donor-card" aria-label="Donor: ${d.name}">
          <div class="donor-card-header">
            <div class="donor-avatar badge ${getBloodGroupClass(d.bloodGroup)}">${getInitials(d.name)}</div>
            <div>
              <h3 class="donor-name">${d.name}</h3>
              <span class="badge blood-group-badge ${getBloodGroupClass(d.bloodGroup)}">${d.bloodGroup}</span>
            </div>
          </div>
          <div class="donor-card-body">
            <p class="donor-city"><i data-lucide="map-pin"></i> ${d.city}</p>
            <p class="donor-availability availability--available"><i data-lucide="circle"></i> Available Now</p>
          </div>
          <button class="btn btn-primary btn-full contact-donor-btn" data-donor='${JSON.stringify({name: d.name, bgClass: getBloodGroupClass(d.bloodGroup), bloodGroup: d.bloodGroup, city: d.city, phone: d.phone, status: "Available Now"})}'>
            Contact Donor
          </button>
        </article>
      `;
    });
    listHtml += '</div>';
    
    matchedSection.innerHTML = `
      <h3>Matching Donors Found</h3>
      <p class="matching-info">Showing compatible donors for ${group} in ${city}</p>
      ${listHtml}
      <button class="btn btn-secondary mt-3" onclick="window.location.reload()" style="margin-top: 24px;">Submit Another Request</button>
    `;

    if (window.lucide) window.lucide.createIcons({ root: matchedSection });

    // Contact modal wiring
    matchedSection.querySelectorAll('.contact-donor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = JSON.parse(btn.dataset.donor);
        window.Modal.open(`
          <div class="donor-contact-modal" style="text-align:center;"> 
            <h2 style="margin-bottom: 8px;">${d.name}</h2> 
            <span class="badge blood-group-badge ${d.bgClass}" style="margin-bottom: 16px;">${d.bloodGroup}</span> 
            <div style="text-align:left; margin: 16px 0; background: var(--color-surface); padding: 16px; border-radius: var(--radius-md);">
              <p style="margin-bottom:8px; display:flex; align-items:center; gap:8px;"><i data-lucide="map-pin"></i> ${d.city}</p> 
              <p style="margin-bottom:8px; display:flex; align-items:center; gap:8px;"><i data-lucide="phone"></i> <strong>${d.phone}</strong></p> 
              <p class="availability availability--available" style="color: var(--color-success); display:flex; align-items:center; gap:8px;"><i data-lucide="circle"></i> ${d.status}</p> 
            </div>
            <div class="modal-actions" style="justify-content:center;"> 
              <button class="btn btn-primary" id="copy-phone-btn" data-phone="${d.phone}"> 
                <i data-lucide="copy"></i> Copy Number 
              </button> 
              <button class="btn btn-secondary modal-close-btn">Close</button> 
            </div> 
          </div>
        `);
        document.getElementById('copy-phone-btn').addEventListener('click', (ev) => {
           navigator.clipboard.writeText(d.phone);
           const btnRef = ev.currentTarget;
           btnRef.innerHTML = `<i data-lucide="check"></i> Copied!`;
           if(window.lucide) window.lucide.createIcons({root: btnRef});
           setTimeout(() => {
             btnRef.innerHTML = `<i data-lucide="copy"></i> Copy Number`;
             if(window.lucide) window.lucide.createIcons({root: btnRef});
           }, 2000);
        });
      });
    });
  }

  // Live Feed
  async function loadFeed() {
    feedList.innerHTML = generateSkeleton(5, 'row');
    
    await sleep(800);

    let allReqs = [...mockRequests, ...Storage.getRequests()];
    allReqs = allReqs.filter(r => r.status !== 'fulfilled');
    allReqs.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    
    const topReqs = allReqs.slice(0, 10);
    
    if (topReqs.length === 0) {
      feedList.innerHTML = `<p style="text-align:center; color: var(--color-text-muted); padding: 16px;">No live requests right now.</p>`;
      return;
    }

    feedList.innerHTML = topReqs.map(r => {
      const urgencyLabel = r.urgency.charAt(0).toUpperCase() + r.urgency.slice(1);
      return `
        <div class="feed-item">
          <span class="badge blood-group-badge ${getBloodGroupClass(r.bloodGroup)}">${r.bloodGroup}</span>
          <div class="feed-details">
            <strong>${r.city}</strong>
            <span>${r.unitsRequired} unit(s) needed</span>
          </div>
          <div class="feed-meta">
            <span class="badge urgency-${r.urgency}">${urgencyLabel}</span>
            <span class="feed-time">${timeAgo(r.submittedAt)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  loadFeed();
  setInterval(loadFeed, 30000); // 30s refresh
});
