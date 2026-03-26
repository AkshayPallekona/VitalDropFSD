import { applyValidation } from '../lib/validation.js';
import { Storage } from '../lib/storage.js';
import { sleep, uid, getBloodGroupClass, getInitials } from '../lib/utils.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('donor-form');
  const submitBtn = document.getElementById('submit-btn');
  const bgSelect = document.getElementById('blood-group');
  const bgPreview = document.getElementById('bg-badge-preview');
  const notesArea = document.getElementById('medical-notes');
  const notesCounter = document.getElementById('notes-counter');
  const lastDonationInput = document.getElementById('last-donation');

  // Set max date for last donation to today
  if (lastDonationInput) {
    lastDonationInput.max = new Date().toISOString().split('T')[0];
  }

  // Blood group preview
  if (bgSelect) {
    bgSelect.addEventListener('change', () => {
      const val = bgSelect.value;
      if (val) {
        bgPreview.className = `badge ${getBloodGroupClass(val)}`;
        bgPreview.textContent = val;
        bgPreview.classList.add('visible');
      } else {
        bgPreview.classList.remove('visible');
      }
    });
  }

  // Notes counter
  if (notesArea) {
    notesArea.addEventListener('input', () => {
      const remain = 200 - notesArea.value.length;
      notesCounter.textContent = `${remain} remaining`;
      if (remain < 30) notesCounter.classList.add('limit-near');
      else notesCounter.classList.remove('limit-near');
    });
  }

  if (form) {
    const inputs = form.querySelectorAll('input, select, textarea');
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

      if (lastDonationInput && lastDonationInput.value) {
        const selected = new Date(lastDonationInput.value);
        const today = new Date();
        if (selected > today) {
          isValid = false;
          lastDonationInput.classList.add('is-error');
          const err = lastDonationInput.parentElement.querySelector('.field-error');
          if (err) {
            err.textContent = 'Date cannot be in the future.';
            err.classList.add('visible');
          }
          if (!firstInvalid) firstInvalid = lastDonationInput;
        }
      }

      if (!isValid && firstInvalid) {
        firstInvalid.focus();
        return;
      }

      submitBtn.classList.add('btn--loading');
      
      await sleep(800);

      const formData = {
        id: uid(),
        name: document.getElementById('name').value.trim(),
        age: parseInt(document.getElementById('age').value, 10),
        bloodGroup: bgSelect.value,
        city: document.getElementById('city').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        lastDonationDate: lastDonationInput.value,
        medicalNotes: notesArea.value.trim(),
        availability: 'available',
        registeredAt: new Date().toISOString()
      };

      const success = Storage.saveDonor(formData);
      submitBtn.classList.remove('btn--loading');

      if (success) {
        form.style.display = 'none';
        const container = document.getElementById('success-container');
        
        const initials = getInitials(formData.name);
        const bgClass = getBloodGroupClass(formData.bloodGroup);

        container.innerHTML = `
          <div class="success-state">
            <i data-lucide="check-circle-2" class="success-icon"></i>
            <h2>Registration Successful!</h2>
            <p>Your profile is now live and searchable by recipients.</p>
            <div class="donor-summary card">
              <div class="donor-summary-avatar">${initials}</div>
              <div class="donor-summary-details">
                <div class="donor-summary-name">${formData.name}</div>
                <div class="donor-summary-meta">
                  <span class="badge ${bgClass}">${formData.bloodGroup}</span>
                  <span><i data-lucide="map-pin" style="width:14px;height:14px"></i> ${formData.city}</span>
                </div>
              </div>
            </div>
            <div class="success-actions">
              <a href="donors.html" class="btn btn-primary">View All Donors</a>
              <button id="register-another" class="btn btn-secondary">Register Another</button>
            </div>
          </div>
        `;

        if (window.lucide) window.lucide.createIcons({ root: container });
        window.Toast.show({ type: 'success', title: 'Registered!', message: 'Thank you for joining the life-saving community.' });

        const regAnother = document.getElementById('register-another');
        if (regAnother) {
          regAnother.addEventListener('click', () => {
            window.location.reload();
          });
        }
      } else {
        window.Toast.show({ type: 'error', title: 'Registration Failed', message: 'Could not save your details. Please try again.' });
      }
    });
  }
});
