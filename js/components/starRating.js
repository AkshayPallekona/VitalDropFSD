export function createStarRating(container, hiddenInput, labelEl) {
  let selectedRating = 0;
  const labels = {
    1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent'
  };

  container.innerHTML = '';
  const buttons = [];

  for (let i = 1; i <= 5; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'star-btn';
    btn.dataset.value = i;
    btn.setAttribute('aria-label', `${i} star${i > 1 ? 's' : ''}`);
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = '★';

    btn.addEventListener('mouseenter', () => fillStars(i));
    btn.addEventListener('mouseleave', () => fillStars(selectedRating));
    btn.addEventListener('click', () => {
      selectedRating = i;
      hiddenInput.value = i;
      fillStars(selectedRating);
      updateAriaAndLabel();
      // Remove any error state
      container.classList.remove('is-error');
      const err = container.parentElement?.querySelector('.field-error');
      if (err) err.classList.remove('visible');
    });

    buttons.push(btn);
    container.appendChild(btn);
  }

  container.style.cssText = `display: flex; gap: 4px; padding: 4px;`;
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .star-btn { background: none; border: none; font-size: 32px; cursor: pointer; color: var(--color-text-light); transition: color 150ms; line-height: 1; padding: 0;}
    .star-btn:hover { color: var(--color-primary-light); }
  `;
  container.appendChild(styleEl);

  function fillStars(maxIndex) {
    buttons.forEach((b, idx) => {
      if (idx < maxIndex) {
         b.classList.add('filled');
         b.style.color = 'var(--color-primary)';
      } else {
         b.classList.remove('filled');
         b.style.color = 'var(--color-text-light)';
      }
    });
  }

  function updateAriaAndLabel() {
    buttons.forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.value === String(selectedRating) ? 'true' : 'false');
    });
    if (labelEl) {
      labelEl.textContent = labels[selectedRating] || '';
    }
  }
}
