/**
 * Aditya Hire - Portfolio Client Scripts
 * Handles: Scroll animations, mobile navigation auto-close,
 * and clipboard copy actions.
 */

(function () {
  'use strict';

  // 1. Ensure Light Theme Consistency
  document.documentElement.setAttribute('data-theme', 'light');

  // 2. Scroll Animations (IntersectionObserver)
  const fadeElements = document.querySelectorAll('.fade-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    fadeElements.forEach((el) => observer.observe(el));
  } else {
    fadeElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Close Mobile Menu on Link Click
  const mobileLinks = document.querySelectorAll('.nav-link-item, .nav-link-custom');
  const navbarCollapse = document.getElementById('navbarContent');
  if (navbarCollapse) {
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
          }
        }
      });
    });
  }

  // 4. Highlight the active navigation link while scrolling
  const navLinks = document.querySelectorAll('.nav-link-item[href^="#"]');
  const navSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter((section) => section);
  const uniqueSections = Array.from(new Set(navSections));

  function updateActiveNavigation() {
    const marker = window.scrollY + window.innerHeight * 0.28;
    let activeSection = null;

    uniqueSections.forEach((section) => {
      if (section.offsetTop <= marker) {
        activeSection = section;
      }
    });

    navLinks.forEach((link) => {
      const isActive = activeSection && link.getAttribute('href') === `#${activeSection.id}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  let navUpdateQueued = false;
  window.addEventListener('scroll', () => {
    if (!navUpdateQueued) {
      navUpdateQueued = true;
      window.requestAnimationFrame(() => {
        updateActiveNavigation();
        navUpdateQueued = false;
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateActiveNavigation);
  updateActiveNavigation();

  // 5. Copy Email Action with Visual Feedback
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = 'adityahire08@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalContent = copyBtn.innerHTML;
        copyBtn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Copied!</span>
        `;
        copyBtn.style.borderColor = 'var(--accent)';
        copyBtn.style.color = 'var(--accent)';
        setTimeout(() => {
          copyBtn.innerHTML = originalContent;
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 2200);
      });
    });
  }

  // 6. Contact Form Submission (Works on file:// and http/https://)
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const statusMsg = document.getElementById('formStatusMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !message) return;

      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending...</span>';
      if (statusMsg) {
        statusMsg.className = 'mb-2 d-none';
      }

      // Check if browsing locally via file:// protocol
      const isFileProtocol = window.location.protocol === 'file:';

      if (isFileProtocol) {
        // Direct local fallback via mailto
        const mailtoUrl = `mailto:adityahire08@gmail.com?subject=${encodeURIComponent(
          subject ? `[Portfolio] ${subject}` : `Message from ${name}`
        )}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;
        
        window.location.href = mailtoUrl;

        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        if (statusMsg) {
          statusMsg.className = 'mb-2 d-block';
          statusMsg.style.background = 'rgba(128, 0, 32, 0.35)';
          statusMsg.style.border = '1px solid rgba(128, 0, 32, 0.6)';
          statusMsg.style.color = '#ffffff';
          statusMsg.innerHTML = '✓ Opening email client with your message!';
        }
        contactForm.reset();
        return;
      }

      // Live server (GitHub Pages / Vercel / Netlify / http): AJAX post to FormSubmit
      fetch('https://formsubmit.co/ajax/adityahire08@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `[Portfolio Inquiry] ${subject || 'New Message'}`,
          message: message
        })
      })
        .then((response) => response.json())
        .then((data) => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;

          if (statusMsg) {
            statusMsg.className = 'mb-2 d-block';
            statusMsg.style.background = 'rgba(22, 163, 74, 0.2)';
            statusMsg.style.border = '1px solid rgba(34, 197, 94, 0.4)';
            statusMsg.style.color = '#86efac';
            statusMsg.innerHTML = '✓ Message sent successfully! I will reply shortly.';
          }
          contactForm.reset();
        })
        .catch((error) => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;

          const mailtoFallback = `mailto:adityahire08@gmail.com?subject=${encodeURIComponent(
            subject || 'Portfolio Inquiry'
          )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
          )}`;
          window.location.href = mailtoFallback;

          if (statusMsg) {
            statusMsg.className = 'mb-2 d-block';
            statusMsg.style.background = 'rgba(128, 0, 32, 0.35)';
            statusMsg.style.border = '1px solid rgba(128, 0, 32, 0.6)';
            statusMsg.style.color = '#ffffff';
            statusMsg.innerHTML = '✓ Opened mail client to send your message!';
          }
        });
    });
  }
})();
