// ============================================================
// main.js — General website logic
// Controls: navigation menu, scroll-to-top, active page
// ============================================================

document.addEventListener('DOMContentLoaded', function () {

  // ── 1. MOBILE NAVIGATION TOGGLE ─────────────────────────
  // When a user clicks the hamburger (☰) button, open/close the nav menu
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      // Change icon between ☰ and ✕
      menuBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    // Close menu if user clicks any link
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuBtn.textContent = '☰';
      });
    });

    // Close menu if user clicks outside of navbar
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.navbar')) {
        navLinks.classList.remove('open');
        menuBtn.textContent = '☰';
      }
    });
  }

  // ── 2. HIGHLIGHT ACTIVE PAGE IN NAVBAR ──────────────────
  // Reads the current page filename and marks the right nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.navbar__links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ── 3. SCROLL-TO-TOP BUTTON ─────────────────────────────
  // Shows a button when user scrolls down 300px; clicking scrolls back to top
  const scrollBtn = document.getElementById('scrollTopBtn');

  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── 4. CONTACT FORM HANDLER ──────────────────────────────
  // Shows a success message when the contact form is submitted
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Prevents the page from reloading

      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent = '✅ Message Sent!';
      btn.disabled = true;
      btn.style.background = 'var(--color-green)';

      // Reset form after 3 seconds
      setTimeout(function () {
        contactForm.reset();
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.background = '';
      }, 3000);
    });
  }

});

// ── 5. MODAL FUNCTIONS (used by cards on all pages) ─────
// Opens the Google Maps modal for a specific business
function openMapModal(name, embedUrl) {
  const modal   = document.getElementById('mapModal');
  const title   = document.getElementById('mapModalTitle');
  const iframe  = document.getElementById('mapIframe');

  if (modal && title && iframe) {
    title.textContent = '📍 ' + name;
    iframe.src = embedUrl;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

// Closes the map modal
function closeMapModal() {
  const modal  = document.getElementById('mapModal');
  const iframe = document.getElementById('mapIframe');

  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (iframe) iframe.src = ''; // Clear the iframe to stop loading
  }
}

// Close modal when clicking the dark overlay behind it
document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('mapModal');
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        closeMapModal();
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMapModal();
    }
  });
});