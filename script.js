/**
 * DR. VAMA MEHTA - PORTFOLIO INTERACTIVITY
 * Vanilla JavaScript implementation for smooth scroll, reveal animations,
 * scroll progress, active navigation tracking, and mobile drawer.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const revealElements = document.querySelectorAll('.reveal');

  // --- Scroll Progress Bar ---
  const updateScrollProgress = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  };

  // --- Navbar Background Shift on Scroll ---
  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };

  // --- Active Link Highlighting ---
  const highlightActiveSection = () => {
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  // --- Intersection Observer for Scroll Reveals ---
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('active');
        }, parseInt(delay, 10));
        // Unobserve after revealing once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Mobile Navigation Menu Toggle ---
  const toggleMobileMenu = (forceClose = false) => {
    if (forceClose || mobileMenu?.classList.contains('active')) {
      mobileToggle?.classList.remove('active');
      mobileMenu?.classList.remove('active');
      mobileOverlay?.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      mobileToggle?.classList.add('active');
      mobileMenu?.classList.add('active');
      mobileOverlay?.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => toggleMobileMenu());
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', () => toggleMobileMenu(true));
  }

  // --- Close Mobile Menu on Nav Link Click ---
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        toggleMobileMenu(true);
      }
    });
  });

  // --- Parallax Effect on Banner ---
  const bannerBg = document.querySelector('.visual-banner-bg');
  const handleParallax = () => {
    if (bannerBg) {
      const banner = bannerBg.parentElement;
      if (banner) {
        const rect = banner.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const speed = 0.2;
          const yPos = (window.innerHeight - rect.top) * speed;
          bannerBg.style.transform = `translateY(${yPos}px)`;
        }
      }
    }
  };

  // --- Combined Scroll Event Listener ---
  window.addEventListener('scroll', () => {
    updateScrollProgress();
    handleNavbarScroll();
    highlightActiveSection();
    handleParallax();
  }, { passive: true });

  // Initial triggers on page load
  updateScrollProgress();
  handleNavbarScroll();
  highlightActiveSection();
});
