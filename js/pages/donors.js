import { mockDonors } from '../data/mockData.js';
import { Storage } from '../lib/storage.js';
import { sleep, getBloodGroupClass, getInitials, debounce } from '../lib/utils.js';
import { generateSkeleton } from '../components/skeleton.js';
import { setupPagination } from '../components/pagination.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('donors-container');
  const countsEl = document.getElementById('results-count');
  const form = document.getElementById('donor-search-form');
  const cityInput = document.getElementById('search-city');
  const bgSelect = document.getElementById('search-bg');
  const availabilitySelect = document.getElementById('search-availability');
  const filtersContainer = document.getElementById('active-filters');
  const viewBtns = document.querySelectorAll('.view-btn');

  let allDonors = [];
  let filteredDonors = [];
  let currentView = 'grid';
  let currentPage = 1;
  const itemsPerPage = 9;

  const urlParams = new URLSearchParams(window.location.search);
  const paramGroup = urlParams.get('group');
  if (paramGroup) bgSelect.value = paramGroup;
  const paramCity = urlParams.get('city');
  if (paramCity) cityInput.value = paramCity;

  async function fetchDonors() {
    container.innerHTML = generateSkeleton(itemsPerPage, currentView === 'list' ? 'row' : 'card');
    await sleep(800);
    allDonors = [...Storage.getDonors(), ...mockDonors];
    allDonors.sort((a, b) => new Date(b.registeredAt || 0) - new Date(a.registeredAt || 0));
    applyFilters();
  }

  function applyFilters() {
    const term = cityInput.value.toLowerCase().trim();
    const bg = bgSelect.value;
    const avail = availabilitySelect.value;

    filteredDonors = allDonors.filter(d => {
      const matchCity = d.city.toLowerCase().includes(term);
      const matchBg = bg ? d.bloodGroup === bg : true;
      const matchAvail = avail === 'all' ? true : d.availability === avail;
      return matchCity && matchBg && matchAvail;
    });

    currentPage = 1;
    renderFilters(term, bg, avail);
    renderDonors();
  }

  function renderFilters(term, bg, avail) {
    let html = '';
    if (term) {
      html += `<span class="filter-tag">Location: ${term} <button class="filter-remove" data-type="city" aria-label="Remove city filter"><i data-lucide="x"></i></button></span>`;
    }
    if (bg) {
      html += `<span class="filter-tag">Group: ${bg} <button class="filter-remove" data-type="bg" aria-label="Remove blood group filter"><i data-lucide="x"></i></button></span>`;
    }
    if (avail === 'available') {
      html += `<span class="filter-tag">Available Now <button class="filter-remove" data-type="avail" aria-label="Remove availability filter"><i data-lucide="x"></i></button></span>`;
    }
    filtersContainer.innerHTML = html;
    if (window.lucide) window.lucide.createIcons({ root: filtersContainer });

    filtersContainer.querySelectorAll('.filter-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        if (type === 'city') cityInput.value = '';
        if (type === 'bg') bgSelect.value = '';
        if (type === 'avail') availabilitySelect.value = 'all';
        applyFilters();
      });
    });
  }

  function renderDonors() {
    countsEl.textContent = `${filteredDonors.length} donors found`;
    
    if (filteredDonors.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; margin-top: var(--space-2xl);">
          <i data-lucide="users" class="empty-illustration"></i>
          <h3 class="empty-heading">No donors found</h3>
          <p class="empty-description">Try adjusting your search criteria or checking back later.</p>
          <button class="btn btn-secondary mt-3" id="clear-filters-btn">Clear all filters</button>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons({ root: container });
      const clearBtn = document.getElementById('clear-filters-btn');
      if (clearBtn) clearBtn.addEventListener('click', () => {
        cityInput.value = ''; bgSelect.value = ''; availabilitySelect.value = 'all';
        applyFilters();
      });
      document.getElementById('pagination-container').style.display = 'none';
      return;
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = filteredDonors.slice(start, end);

    container.className = `donor-grid ${currentView === 'list' ? 'view-list' : ''}`;

    let html = '';
    paginatedItems.forEach((d, index) => {
      const isConfigured = d.availability === 'available';
      const availClass = isConfigured ? 'availability--available' : 'availability--unavailable';
      const availText = isConfigured ? 'Available Now' : 'Currently Unavailable';
      const delay = currentView === 'grid' ? `${index * 0.05}s` : '0s';

      html += `
        <article class="card donor-card" aria-label="Donor: ${d.name}" style="animation-delay: ${delay};">
          <div class="donor-card-header">
            <div class="donor-avatar badge ${getBloodGroupClass(d.bloodGroup)}">${getInitials(d.name)}</div>
            <div>
              <h3 class="donor-name">${d.name}</h3>
              <span class="badge blood-group-badge ${getBloodGroupClass(d.bloodGroup)}">${d.bloodGroup}</span>
            </div>
          </div>
          <div class="donor-card-body">
            <p class="donor-city"><i data-lucide="map-pin"></i> ${d.city}</p>
            <p class="donor-last-donation"><i data-lucide="calendar"></i> Last donated: ${d.lastDonationDate || 'First time donor'}</p>
            <p class="availability ${availClass}"><i data-lucide="${isConfigured ? 'check-circle' : 'circle-off'}"></i> ${availText}</p>
          </div>
          <button class="btn btn-primary btn-full contact-donor-btn" ${!isConfigured ? 'disabled' : ''} data-donor='${JSON.stringify({name: d.name, bgClass: getBloodGroupClass(d.bloodGroup), bloodGroup: d.bloodGroup, city: d.city, phone: d.phone, status: availText})}'>
            ${isConfigured ? 'Contact Donor' : 'Unavailable'}
          </button>
        </article>
      `;
    });

    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons({ root: container });

    setupPagination(filteredDonors.length, itemsPerPage, currentPage, 'pagination-container', (newPage) => {
      currentPage = newPage;
      renderDonors();
      document.querySelector('.donors-list-section').scrollIntoView({ behavior: 'smooth' });
    });

    bindModalEvents();
  }

  function bindModalEvents() {
    container.querySelectorAll('.contact-donor-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = JSON.parse(btn.dataset.donor);
        window.Modal.open(`
          <div class="donor-contact-modal" style="text-align:center;"> 
            <h2 style="margin-bottom: 8px;">${d.name}</h2> 
            <span class="badge blood-group-badge ${d.bgClass}" style="margin-bottom: 16px;">${d.bloodGroup}</span> 
            <div style="text-align:left; margin: 16px 0; background: var(--color-surface); padding: 16px; border-radius: var(--radius-md);">
              <p style="margin-bottom:8px; display:flex; align-items:center; gap:8px;"><i data-lucide="map-pin"></i> ${d.city}</p> 
              <p style="margin-bottom:8px; display:flex; align-items:center; gap:8px;"><i data-lucide="phone"></i> <strong>${d.phone}</strong></p> 
              <p class="availability availability--available" style="color: var(--color-success); display:flex; align-items:center; gap:8px;"><i data-lucide="check-circle"></i> ${d.status}</p> 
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

  // Event Listeners
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    applyFilters();
  });

  bgSelect.addEventListener('change', applyFilters);
  availabilitySelect.addEventListener('change', applyFilters);

  cityInput.addEventListener('input', debounce(() => {
    applyFilters();
  }, 300));

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.getAttribute('data-view');
      renderDonors();
    });
  });

  fetchDonors();
});
