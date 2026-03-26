class ModalSystem {
  constructor() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'modal-overlay';
    this.overlay.setAttribute('aria-hidden', 'true');
    this.overlay.id = 'global-modal';
    this.overlay.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close modal">×</button><div class="modal-content"></div></div>`;
    document.body.appendChild(this.overlay);

    this.box = this.overlay.querySelector('.modal-box');
    this.content = this.overlay.querySelector('.modal-content');
    
    this.overlay.querySelector('.modal-close').addEventListener('click', () => this.close());
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) this.close();
    });

    this.isOpen = false;
    this.previousActiveElement = null;
  }

  open(contentHTML, options = {}) {
    this.previousActiveElement = document.activeElement;
    this.content.innerHTML = contentHTML;
    this.overlay.classList.add('open');
    this.overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    this.isOpen = true;
    
    if (window.lucide) {
      window.lucide.createIcons({ root: this.overlay });
    }

    const firstFocusable = this.box.querySelector('button, [href], input, select, textare, [tabindex]:not([tabindex="-1"])');
    if (firstFocusable) {
       setTimeout(() => firstFocusable.focus(), 100);
    }
    
    // Wire up any generic modal-close buttons
    this.box.querySelectorAll('.modal-close-btn').forEach(btn => btn.addEventListener('click', () => this.close()));
  }

  close() {
    if (!this.isOpen) return;
    this.overlay.classList.remove('open');
    this.overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    this.isOpen = false;
    
    setTimeout(() => {
      if (!this.isOpen) this.content.innerHTML = '';
    }, 200);

    if (this.previousActiveElement) {
      this.previousActiveElement.focus();
    }
  }
}

window.Modal = new ModalSystem();
