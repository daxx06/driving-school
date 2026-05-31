/* ==========================================================================
   SOLUTION Driving School, Dehradun — Main JavaScript
   Mobile hamburger, Scroll highlights, Stats Counters, FAQ Accordions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. NAVBAR — Mobile hamburger drawer & Scroll transparency
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navOverlay = document.getElementById('nav-overlay');
  const navItems = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  // Scroll visibility & border effect
  const handleNavScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run immediately on load

  // Mobile menu drawer toggle
  const toggleMobileNav = () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('active');
    // Prevent background body scrolling when menu is open
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMobileNav);
  navOverlay.addEventListener('click', toggleMobileNav);

  // Close mobile nav drawer when tapping any link inside
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // Active section navbar link highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const highlightNav = () => {
    const scrollPos = window.scrollY + 120; // offset
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navItems.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  // ==========================================
  // 2. STATS COUNTERS — Animate count on scroll
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let statsAnimated = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const isInteger = Number.isInteger(target) && stat.getAttribute('data-target').indexOf('.') === -1;
      let count = 0;
      const speed = 2000 / target; // Total duration 2 seconds

      const updateCount = () => {
        if (isInteger) {
          const increment = Math.ceil(target / 40);
          count += increment;
          if (count >= target) {
            stat.textContent = target;
          } else {
            stat.textContent = count;
            setTimeout(updateCount, 40);
          }
        } else {
          // Floating point numbers (e.g. 5.0 Google Rating)
          const increment = 0.1;
          count = parseFloat((count + increment).toFixed(1));
          if (count >= target) {
            stat.textContent = target.toFixed(1);
          } else {
            stat.textContent = count;
            setTimeout(updateCount, 40);
          }
        }
      };

      updateCount();
    });
  };

  // Setup Intersection Observer for Stats Section
  const statsSection = document.querySelector('.stats');
  if (statsSection && statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          animateStats();
          statsAnimated = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    statsObserver.observe(statsSection);
  }

  // ==========================================
  // 3. COLLAPSIBLE FAQ ACCORDION
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (trigger && answer) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items for a neat, premium accordion experience
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherTrigger = otherItem.querySelector('.faq-trigger');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            const otherIcon = otherItem.querySelector('.faq-icon');

            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            if (otherAnswer) {
              otherAnswer.style.maxHeight = null;
              otherAnswer.setAttribute('hidden', '');
            }
            if (otherIcon) otherIcon.textContent = '+';
          }
        });

        // Toggle the clicked accordion item
        if (isActive) {
          item.classList.remove('active');
          trigger.setAttribute('aria-expanded', 'false');
          answer.style.maxHeight = null;
          answer.setAttribute('hidden', '');
          if (icon) icon.textContent = '+';
        } else {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          answer.removeAttribute('hidden');
          if (icon) icon.textContent = '−'; // Minus sign
        }
      });
    }
  });

  // ==========================================
  // 4. SMOOTH SCROLL FOR ANCHORS WITH NAV HEIGHT OFFSET
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return; // Skip default dummy anchors
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight : 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ==========================================
  // 5. SCROLL REVEAL ANIMATIONS (Fade in sections smoothly)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    // Set standard transition classes
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    revealObserver.observe(el);
  });

  // Custom styling rule insertion to support revealed state
  const sheet = window.document.styleSheets[0];
  if (sheet) {
    try {
      sheet.insertRule('.reveal.revealed { opacity: 1 !important; transform: translateY(0) !important; }', sheet.cssRules.length);
    } catch (e) {
      // Fallback in case stylesheet isn't directly writable
      const styleTag = document.createElement('style');
      styleTag.innerHTML = '.reveal.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
      document.head.appendChild(styleTag);
    }
  }

  // ==========================================
  // 6. SCROLL TRIGGER FOR MOB CTAS & DESKTOP FLOATS
  // ==========================================
  const whatsappFloat = document.getElementById('whatsapp-floating-action');
  const mobileStickyCta = document.getElementById('mobile-sticky-cta-bar');

  // Initial opacity setup
  if (whatsappFloat) {
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.transform = 'scale(0.8)';
    whatsappFloat.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    whatsappFloat.style.pointerEvents = 'none';
  }

  if (mobileStickyCta) {
    mobileStickyCta.style.transform = 'translateY(100%)';
    mobileStickyCta.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  }

  const handleScrollCtas = () => {
    const scrollThreshold = 300; // Show after scrolling 300px
    const isMobile = window.innerWidth <= 768;

    if (window.scrollY > scrollThreshold) {
      if (!isMobile && whatsappFloat) {
        whatsappFloat.style.opacity = '1';
        whatsappFloat.style.transform = 'scale(1)';
        whatsappFloat.style.pointerEvents = 'auto';
      }
      if (isMobile && mobileStickyCta) {
        mobileStickyCta.style.transform = 'translateY(0)';
      }
    } else {
      if (whatsappFloat) {
        whatsappFloat.style.opacity = '0';
        whatsappFloat.style.transform = 'scale(0.8)';
        whatsappFloat.style.pointerEvents = 'none';
      }
      if (mobileStickyCta) {
        mobileStickyCta.style.transform = 'translateY(100%)';
      }
    }
  };

  window.addEventListener('scroll', handleScrollCtas, { passive: true });
  window.addEventListener('resize', handleScrollCtas, { passive: true });

});
