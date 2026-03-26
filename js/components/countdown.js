export function createCountdown(targetDate, containerEl) {
  function update() {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) {
      containerEl.innerHTML = `<strong>Starting now!</strong>`;
      return false;
    }
    
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    containerEl.innerHTML = `
      <div class="countdown" style="display: flex; gap: 10px; font-weight: 600; font-variant-numeric: tabular-nums;">
        <span style="background: var(--color-surface); padding: 4px 8px; border-radius: var(--radius-sm);">${d}d</span>
        <span style="background: var(--color-surface); padding: 4px 8px; border-radius: var(--radius-sm);">${h}h</span>
        <span style="background: var(--color-surface); padding: 4px 8px; border-radius: var(--radius-sm);">${m}m</span>
        <span style="background: var(--color-surface); padding: 4px 8px; border-radius: var(--radius-sm);">${s}s</span>
      </div>
    `;
    return true;
  }

  if (update()) {
    const interval = setInterval(() => {
      if (!update()) clearInterval(interval);
    }, 1000);
  }
}
