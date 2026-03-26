export function setupPagination(totalItems, itemsPerPage, currentPage, containerId, onPageChange) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  if (totalPages <= 1) {
    container.style.display = 'none';
    return;
  }
  container.style.display = 'flex';
  container.style.justifyContent = 'center';
  container.style.alignItems = 'center';
  container.style.gap = 'var(--space-md)';
  container.style.marginTop = 'var(--space-2xl)';

  container.innerHTML = `
    <button class="btn btn-secondary" id="prev-page" aria-label="Previous page">
      <i data-lucide="chevron-left"></i> Previous
    </button>
    <span id="page-info">Page ${currentPage} of ${totalPages}</span>
    <button class="btn btn-secondary" id="next-page" aria-label="Next page">
      Next <i data-lucide="chevron-right"></i>
    </button>
  `;

  if (window.lucide) window.lucide.createIcons({ root: container });

  const prevBtn = document.getElementById('prev-page');
  const nextBtn = document.getElementById('next-page');

  if (currentPage === 1) prevBtn.classList.add('btn--disabled');
  if (currentPage === totalPages) nextBtn.classList.add('btn--disabled');

  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  });
  nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  });
}
