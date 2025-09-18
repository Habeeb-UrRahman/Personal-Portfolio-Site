
import React, { useEffect } from 'react';

export const ScrollAnimations: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observe elements with reveal classes
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    revealElements.forEach((el) => observer.observe(el));

    // Add CSS classes for animations
    const style = document.createElement('style');
    style.textContent = `
      .reveal-up {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .reveal-left {
        opacity: 0;
        transform: translateX(-30px);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .reveal-right {
        opacity: 0;
        transform: translateX(30px);
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
      
      .revealed {
        opacity: 1 !important;
        transform: translate(0, 0) !important;
      }
      
      /* Enhanced hover effects */
      .card-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .card-hover:hover {
        transform: translateY(-4px);
        box-shadow: 0 20px 40px -12px hsl(var(--primary) / 0.25);
      }
      
      /* Parallax scrolling effect */
      .parallax {
        will-change: transform;
      }
      
      @media (prefers-reduced-motion: reduce) {
        .reveal-up,
        .reveal-left,
        .reveal-right,
        .card-hover {
          opacity: 1;
          transform: none;
          transition: none;
          animation: none;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      observer.disconnect();
      document.head.removeChild(style);
    };
  }, []);

  return null;
};
