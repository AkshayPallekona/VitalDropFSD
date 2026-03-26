class ToastSystem {
  constructor() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'toast-container';
      this.container.setAttribute('aria-live', 'assertive');
      this.container.setAttribute('role', 'region');
      this.container.setAttribute('aria-label', 'Notifications');
      document.body.appendChild(this.container);
    }
  }

  show({ type = 'info', title = '', message = '' }) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;

    let icon = 'info';
    if (type === 'success') icon = 'check-circle-2';
    else if (type === 'error') icon = 'alert-circle';

    toast.innerHTML = `
      <i data-lucide="${icon}"></i>
      <div class="toast-body">
        <p class="toast-title">${title}</p>
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close" aria-label="Dismiss">×</button>
    `;

    this.container.appendChild(toast);
    
    if (window.lucide) {
      window.lucide.createIcons({ root: toast });
    }

    const closeBtn = toast.querySelector('.toast-close');
    const dismiss = () => {
      if (toast.classList.contains('toast--closing')) return;
      toast.classList.add('toast--closing');
      toast.addEventListener('animationend', () => toast.remove());
    };

    closeBtn.addEventListener('click', dismiss);
    const timer = setTimeout(dismiss, 4000);
    
    toast.addEventListener('mouseenter', () => clearTimeout(timer));
    toast.addEventListener('mouseleave', () => { setTimeout(dismiss, 4000) });
  }
}

window.Toast = new ToastSystem();
