(function () {
  // Refresh Lucide icons
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Toast feedback helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-3');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-3');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2500);
  }

  // Sticky navbar background state
  const navbar = document.getElementById('navbar');
  function updateNavbar() {
    if (!navbar) return;
    navbar.classList.toggle('nav-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Project category filtering
  const filterWrap = document.getElementById('project-filters');
  const projectCards = document.querySelectorAll('[data-project-category]');

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const filter = btn.getAttribute('data-filter') || 'All';

      filterWrap.querySelectorAll('.filter-btn').forEach((el) => {
        el.classList.remove('bg-[#f4f3ef]', 'text-[#0a0c0e]', 'border-[#f4f3ef]');
        el.classList.add('bg-white/5', 'text-[#c7cbc8]', 'border-white/15');
      });
      btn.classList.add('bg-[#f4f3ef]', 'text-[#0a0c0e]', 'border-[#f4f3ef]');
      btn.classList.remove('bg-white/5', 'text-[#c7cbc8]', 'border-white/15');

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-project-category') || '').split(',').map((s) => s.trim());
        const show = filter === 'All' || categories.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  }

  // Copy-to-clipboard buttons with fallback
  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Copied: ' + text);
    } catch (err) {
      showToast('Press Ctrl+C to copy');
    }
    document.body.removeChild(textarea);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast('Copied: ' + text))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
  });

  // Contact form builds a pre-filled email draft
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();
      const status = document.getElementById('form-status');

      const body = `Hi Collins,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoUrl = `mailto:moseticollins20@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = 'Opening your email app with this message ready to send.';
      }
      showToast('Email draft ready');
      window.location.href = mailtoUrl;
    });
  }

  // Smooth scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  refreshIcons();
})();
