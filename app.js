document.addEventListener('DOMContentLoaded', () => {
  let ticking = false;

  function parallaxScroll() {
    const scrolled = window.pageYOffset;

    const parallaxImages = document.querySelectorAll('.image-parallax');
    parallaxImages.forEach((section) => {
      const speed = parseFloat(section.getAttribute('data-speed')) || 0.5;
      const image = section.querySelector('.parallax-image');
      if (image) {
        const yPos = -(scrolled - section.offsetTop) * speed;
        image.style.transform = `translate(-50%, calc(-50% + ${yPos}px))`;
      }
    });

    const heroBg = document.querySelector('.parallax-bg');
    if (heroBg) {
      const heroSpeed = parseFloat(heroBg.getAttribute('data-speed')) || 0.5;
      const yPos = scrolled * heroSpeed;
      heroBg.style.transform = `translateY(${yPos}px)`;
    }

    ticking = false;
  }

  function requestParallaxTick() {
    if (!ticking) {
      window.requestAnimationFrame(parallaxScroll);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestParallaxTick, { passive: true });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(
    '.data-card, .impact-section, .industry-card, .recommendation-card'
  );

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
  });

  const smoothLinks = document.querySelectorAll('a[href^="#"]');
  smoothLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  parallaxScroll();
});

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
