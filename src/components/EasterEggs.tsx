import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

interface EasterEggState {
  konamiCode: string[];
  clickCount: number;
  secretMode: boolean;
  showKitty: boolean;
}

export const EasterEggs: React.FC = () => {
  const { toast } = useToast();
  const [state, setState] = useState<EasterEggState>({
    konamiCode: [],
    clickCount: 0,
    secretMode: false,
    showKitty: false
  });

  // Konami Code: ↑↑↓↓←→←→BA
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Konami Code Detection
      const newSequence = [...state.konamiCode, event.code];
      if (newSequence.length > konamiSequence.length) {
        newSequence.shift();
      }

      setState(prev => ({ ...prev, konamiCode: newSequence }));

      if (JSON.stringify(newSequence) === JSON.stringify(konamiSequence)) {
        activateSecretMode();
      }

      // Secret shortcuts
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case 'h':
            event.preventDefault();
            showHiddenMessage();
            break;
          case 'k':
            event.preventDefault();
            showKitty();
            break;
          case 'r':
            event.preventDefault();
            modernGlitchMode();
            break;
        }
      }

      // Fun reactions to typing
      if (event.key === ' ') {
        createSpaceParticle();
      }
    };

    const handleClick = (event: MouseEvent) => {
      const newClickCount = state.clickCount + 1;
      setState(prev => ({ ...prev, clickCount: newClickCount }));

      // Multi-click easter egg
      if (newClickCount === 10) {
        toast({
          title: "🎉 Persistent Clicker!",
          description: "You've clicked 10 times! Here's a virtual high-five! ✋",
        });
      } else if (newClickCount === 50) {
        toast({
          title: "🤖 Dedicated Tester",
          description: "50 clicks?! You're really exploring everything!",
        });
      } else if (newClickCount === 100) {
        activateClickMaster();
      }

      // Click particle effect
      createClickParticle(event.clientX, event.clientY);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClick);
    };
  }, [state]);

  const activateSecretMode = () => {
    setState(prev => ({ ...prev, secretMode: true }));
    toast({
      title: "🎮 KONAMI CODE ACTIVATED!",
      description: "You found the secret! Welcome to developer mode! 🕹️",
    });
    
    // Add rainbow effect to the page
    document.body.style.animation = 'rainbow-bg 2s infinite';
    
    setTimeout(() => {
      document.body.style.animation = '';
      setState(prev => ({ ...prev, secretMode: false }));
    }, 5000);
  };

  const showHiddenMessage = () => {
    toast({
      title: "🕵️ Secret Shortcut Found!",
      description: "Ctrl/Cmd + H reveals hidden messages! Try Ctrl/Cmd + K too!",
    });
  };

  const showKitty = () => {
    setState(prev => ({ ...prev, showKitty: true }));
    setTimeout(() => {
      setState(prev => ({ ...prev, showKitty: false }));
    }, 3000);
  };

  const modernGlitchMode = () => {
    const elements = document.querySelectorAll('h1, h2, h3, .text-primary');
    elements.forEach((el, index) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.animation = `glitch-effect 1s infinite`;
      htmlEl.style.animationDelay = `${index * 0.2}s`;
    });

    toast({
      title: "⚡ Glitch Mode Activated!",
      description: "Reality.exe has stopped working! 🔥",
    });

    setTimeout(() => {
      elements.forEach(el => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.animation = '';
      });
    }, 3000);
  };

  const activateClickMaster = () => {
    toast({
      title: "🏆 CLICK MASTER ACHIEVED!",
      description: "100 clicks! You are the ultimate portfolio explorer!",
    });
    
    // Create explosion effect
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        createClickParticle(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight
        );
      }, i * 50);
    }
  };

  const createClickParticle = (x: number, y: number) => {
    const particle = document.createElement('div');
    particle.className = 'click-particle';
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 6px;
      height: 6px;
      background: hsl(var(--primary));
      border-radius: 50%;
      pointer-events: none;
      z-index: 1000;
      animation: particle-explosion 0.6s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 600);
  };

  const createSpaceParticle = () => {
    const particle = document.createElement('div');
    particle.textContent = '✨';
    particle.style.cssText = `
      position: fixed;
      left: ${Math.random() * window.innerWidth}px;
      top: ${Math.random() * window.innerHeight}px;
      font-size: 20px;
      pointer-events: none;
      z-index: 1000;
      animation: float-up 2s ease-out forwards;
    `;
    
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 2000);
  };

  return (
    <>
      {/* Hidden CSS Animations */}
      <style>{`
        @keyframes rainbow-bg {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
        
        @keyframes glitch-effect {
          0% { 
            transform: translateX(0);
            filter: hue-rotate(0deg);
          }
          20% { 
            transform: translateX(-2px) skew(-1deg);
            filter: hue-rotate(90deg);
            text-shadow: 2px 0 hsl(var(--primary)), -2px 0 hsl(var(--secondary));
          }
          40% { 
            transform: translateX(2px) skew(1deg);
            filter: hue-rotate(180deg);
            text-shadow: -2px 0 hsl(var(--primary)), 2px 0 hsl(var(--secondary));
          }
          60% { 
            transform: translateX(-1px);
            filter: hue-rotate(270deg);
          }
          80% { 
            transform: translateX(1px);
            filter: hue-rotate(360deg);
          }
          100% { 
            transform: translateX(0);
            filter: hue-rotate(0deg);
          }
        }
        
        @keyframes particle-explosion {
          0% {
            transform: scale(1) translate(0, 0);
            opacity: 1;
          }
          100% {
            transform: scale(0) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
            opacity: 0;
          }
        }
        
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(0);
            opacity: 0;
          }
        }
      `}</style>

      {/* Secret Mode Indicator */}
      <AnimatePresence>
        {state.secretMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed top-4 right-4 z-50 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold"
          >
            🎮 SECRET MODE ACTIVE
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kitty Easter Egg */}
      <AnimatePresence>
        {state.showKitty && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed bottom-4 right-4 z-50 text-6xl"
          >
            😺
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Instructions */}
      <div className="fixed bottom-2 left-2 text-xs text-muted-foreground/30 pointer-events-none">
        Try: Konami Code, Ctrl+H, Ctrl+K, Ctrl+R (glitch), or click around!
      </div>
    </>
  );
};