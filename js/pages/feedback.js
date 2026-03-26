import { createStarRating } from '../components/starRating.js';
import { applyValidation } from '../lib/validation.js';
import { Storage } from '../lib/storage.js';
import { sleep, uid, getInitials, timeAgo } from '../lib/utils.js';
import { mockFeedback } from '../data/mockData.js';
import { setupPagination } from '../components/pagination.js';
import { generateSkeleton } from '../components/skeleton.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedback-form');
  const submitBtn = document.getElementById('fb-submit-btn');
  const successState = document.getElementById('fb-success-state');
  
  const ratingInput = document.getElementById('fb-rating-score');
  const ratingContainer = document.getElementById('star-rating-container');
  const ratingLabel = document.getElementById('star-rating-label');
  const ratingError = document.getElementById('rating-error');

  const msgArea = document.getElementById('fb-message');
  const msgCounter = document.getElementById('fb-message-counter');

  const listContainer = document.getElementById('testimonials-list');
  let allFeedback = [];
  let currentPage = 1;
  const itemsPerPage = 5;

  // Init rating component
  createStarRating(ratingContainer, ratingInput, ratingLabel);

  // Message counter
  msgArea.addEventListener('input', () => {
    const remain = 500 - msgArea.value.length;
    msgCounter.textContent = `${remain} remaining`;
    if (remain < 50) msgCounter.classList.add('limit-near');
    else msgCounter.classList.remove('limit-near');
  });

  // Blur validation
  const inputs = form.querySelectorAll('input:not([type="hidden"]), select, textarea');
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

    if (!ratingInput.value) {
      isValid = false;
      ratingContainer.classList.add('is-error');
      ratingError.textContent = 'Please select a rating.';
      ratingError.classList.add('visible');
      if (!firstInvalid) firstInvalid = ratingContainer;
    }

    if (!isValid) {
      if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
      return;
    }

    submitBtn.classList.add('btn--loading');
    await sleep(800);

    const formData = {
      id: uid(),
      name: document.getElementById('fb-name').value.trim(),
      role: document.getElementById('fb-role').value,
      rating: parseInt(ratingInput.value, 10),
      message: msgArea.value.trim(),
      submittedAt: new Date().toISOString()
    };

    const success = Storage.saveFeedback(formData);
    submitBtn.classList.remove('btn--loading');

    if (success) {
      form.style.display = 'none';
      successState.style.display = 'block';
      if (window.lucide) window.lucide.createIcons({root: successState});
      window.Toast.show({ type: 'success', title: 'Feedback Submitted', message: 'Thank you for your thoughts!' });
      
      // Refresh list to include new feedback
      loadFeedbacks();
    } else {
      window.Toast.show({ type: 'error', title: 'Error', message: 'Failed to submit feedback.' });
    }
  });

  async function loadFeedbacks() {
    listContainer.innerHTML = generateSkeleton(itemsPerPage, 'row');
    await sleep(600);

    allFeedback = [...mockFeedback, ...Storage.getFeedback()];
    allFeedback.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

    renderPagination();
  }

  function renderPagination() {
    setupPagination(allFeedback.length, itemsPerPage, currentPage, 'pagination-container', (newPage) => {
      currentPage = newPage;
      renderCurrentPage();
      document.querySelector('.feedback-wall').scrollIntoView({ behavior: 'smooth' });
    });
    renderCurrentPage();
  }

  function renderCurrentPage() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = allFeedback.slice(start, end);

    if (paginatedItems.length === 0) {
      listContainer.innerHTML = '<p>No feedback available yet.</p>';
      return;
    }

    listContainer.innerHTML = paginatedItems.map((fb, index) => {
      const delay = `${index * 0.05}s`;
      const initials = getInitials(fb.name);
      
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        const fill = i <= fb.rating ? 'fill="#fbbf24"' : 'fill="none" color="var(--color-border)"';
        starsHtml += `<i data-lucide="star" ${fill}></i>`;
      }

      return `
        <article class="testimonial-item" aria-label="Feedback from ${fb.name}" style="animation-delay: ${delay};">
          <i data-lucide="quote" class="testimonial-quote-mark"></i>
          <div class="testimonial-header">
            <div class="testimonial-avatar">${initials}</div>
            <div class="testimonial-meta">
              <strong>${fb.name}</strong>
              <span class="badge ${getRoleBadgeClass(fb.role)}">${fb.role}</span>
            </div>
          </div>
          <div class="testimonial-stars" aria-label="Rating: ${fb.rating} out of 5">
            ${starsHtml}
          </div>
          <p class="testimonial-body">${fb.message}</p>
          <div class="testimonial-date">${timeAgo(fb.submittedAt)}</div>
        </article>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons({ root: listContainer });
  }

  function getRoleBadgeClass(role) {
    if (role === 'Donor') return 'blood-a';
    if (role === 'Recipient') return 'blood-o';
    if (role === 'Blood Bank') return 'blood-ab';
    return 'badge-muted';
  }

  loadFeedbacks();
});
