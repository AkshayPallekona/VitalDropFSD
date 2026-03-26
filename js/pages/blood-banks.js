import { mockBloodBanks } from '../data/mockData.js';
import { sleep, debounce } from '../lib/utils.js';
import { generateSkeleton } from '../components/skeleton.js';
import { setupPagination } from '../components/pagination.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('banks-container');
  const countsEl = document.getElementById('results-count');
  const form = document.getElementById('bank-search-form');
  const queryInput = document.getElementById('search-query');

  let filteredBanks = [];
  let currentPage = 1;
  const itemsPerPage = 6;

  async function fetchBanks() {
    container.innerHTML = generateSkeleton(itemsPerPage, 'card');
    await sleep(800);
    applyFilters();
  }

  function applyFilters() {
    const term = queryInput.value.toLowerCase().trim();

    filteredBanks = mockBloodBanks.filter(b => {
      const matchName = b.name.toLowerCase().includes(term);
      const matchCity = b.city.toLowerCase().includes(term);
      return matchName || matchCity;
    });

    currentPage = 1;
    renderBanks();
  }

  function getStatusClass(level) {
    if(level === 'high') return 'status-high';
    if(level === 'medium') return 'status-medium';
    if(level === 'low') return 'status-low';
    return 'status-empty';
  }
  
  function getStatusText(level) {
    if(level === 'high') return 'High';
    if(level === 'medium') return 'Moderate';
    if(level === 'low') return 'Low';
    return 'Empty';
  }

  function renderBanks() {
    countsEl.textContent = `${filteredBanks.length} blood banks found`;
    
    if (filteredBanks.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; margin-top: var(--space-2xl);">
          <i data-lucide="building" class="empty-illustration"></i>
          <h3 class="empty-heading">No blood banks found</h3>
          <p class="empty-description">Try adjusting your search criteria.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons({ root: container });
      document.getElementById('pagination-container').style.display = 'none';
      return;
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = filteredBanks.slice(start, end);

    let html = '';
    paginatedItems.forEach((b, index) => {
      const delay = `${index * 0.05}s`;
      let inventoryHtml = '';
      for (const [group, level] of Object.entries(b.inventoryParams)) {
         inventoryHtml += `
           <div class="inventory-item" title="${group}: ${getStatusText(level)}">
             <span class="inventory-group">${group}</span>
             <span class="inventory-status ${getStatusClass(level)}"></span>
           </div>
         `;
      }

      html += `
        <article class="card bank-card" aria-label="Blood Bank: ${b.name}" style="animation-delay: ${delay};">
          <div class="bank-card-header">
            <h3 class="bank-name"><i data-lucide="building-2"></i> ${b.name}</h3>
            <div class="bank-meta">
              <p><i data-lucide="map-pin"></i> ${b.address}, ${b.city}</p>
              <p><i data-lucide="phone"></i> ${b.phone}</p>
              <p><i data-lucide="clock"></i> ${b.hours}</p>
            </div>
          </div>
          <div class="inventory-section">
            <h4>Live Inventory Status</h4>
            <div class="inventory-grid">
              ${inventoryHtml}
            </div>
          </div>
          <div class="bank-actions">
            <a href="tel:${b.phone.replace(/[^0-9]/g, '')}" class="btn btn-primary btn-outline"><i data-lucide="phone-call" style="width:16px"></i> Call Bank</a>
            <button class="btn btn-primary dir-btn" data-lat="${b.lat}" data-lng="${b.lng}"><i data-lucide="navigation" style="width:16px"></i> Directions</button>
          </div>
        </article>
      `;
    });

    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons({ root: container });

    container.querySelectorAll('.dir-btn').forEach(btn => {
      btn.addEventListener('click', () => {
         window.Toast.show({ type: 'info', title: 'Opening Maps', message: 'Redirecting to map application...' });
      });
    });

    setupPagination(filteredBanks.length, itemsPerPage, currentPage, 'pagination-container', (newPage) => {
      currentPage = newPage;
      renderBanks();
      document.querySelector('.banks-list-section').scrollIntoView({ behavior: 'smooth' });
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    applyFilters();
  });

  queryInput.addEventListener('input', debounce(() => {
    applyFilters();
  }, 300));

  fetchBanks();
});
