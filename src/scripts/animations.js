// src/scripts/animations.js
import Splitting from 'splitting';

const animationConfig = {
  'fade-up': { transform: 'translateY(40px)', reset: 'translateY(0)' },
  'fade-down': { transform: 'translateY(-40px)', reset: 'translateY(0)' },
  'fade-left': { transform: 'translateX(40px)', reset: 'translateX(0)' },
  'fade-right': { transform: 'translateX(-40px)', reset: 'translateX(0)' },
  'fade-in': { transform: 'scale(0.9)', reset: 'scale(1)' },
  'zoom-in': { transform: 'scale(0.7)', reset: 'scale(1)' },
  'zoom-out': { transform: 'scale(1.3)', reset: 'scale(1)' }
};

function initCustomAnimations() {
  const elements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const animationType = el.getAttribute('data-animate');
        const delay = parseInt(el.getAttribute('data-delay')) || 0;
        const config = animationConfig[animationType];
        
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = config.reset;
          el.style.transition = 'all 800ms cubic-bezier(0.25, 0.46, 0.45, 0.94)';
          // console.log('✅ Applied animation to:', animationType);
        }, delay);
        
        observer.unobserve(el);
      }
    });
  }, { 
    threshold: 0.05,
    rootMargin: '20% 0px -10% 0px' // Even more sensitive
  });

  // Initialize all animated elements
  elements.forEach(el => {
    const animationType = el.getAttribute('data-animate');
    const config = animationConfig[animationType];

    // Force initial state more aggressively
    el.style.opacity = '0';
    el.style.transform = config.transform;
    el.style.willChange = 'transform, opacity';
    
    observer.observe(el);
  });
}

function initSplitting() {
  Splitting({
    target: '[data-splitting]',
    by: 'chars'
  });
}

function initAllAnimations() {
  initCustomAnimations();
  initSplitting();
}

// Initialize
document.addEventListener('DOMContentLoaded', initAllAnimations);
window.addEventListener('load', () => setTimeout(initAllAnimations, 100));
document.addEventListener('astro:page-load', () => setTimeout(initAllAnimations, 150));