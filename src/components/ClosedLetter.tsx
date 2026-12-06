import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import './ClosedLetter.css';

interface ClosedLetterProps {
  onSealClick: () => void;
  graduateName: string;
  isOpening?: boolean;
}

export default function ClosedLetter({ onSealClick, graduateName, isOpening = false }: ClosedLetterProps) {
  const letterRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpening && flapRef.current && sealRef.current) {
      const flap = flapRef.current;
      const seal = sealRef.current;

      seal.style.transform = 'scale(0.8) rotate(15deg)';
      seal.style.opacity = '0';

      const flapTimer = window.setTimeout(() => {
        flap.style.transform = 'rotateX(-150deg)';
      }, 300);

      const fadeTimer = window.setTimeout(() => {
        if (letterRef.current) {
          letterRef.current.style.transform = 'scale(0.95)';
          letterRef.current.style.opacity = '0';
        }
      }, 1500);

      return () => {
        window.clearTimeout(flapTimer);
        window.clearTimeout(fadeTimer);
      };
    }
  }, [isOpening]);

  return (
    <motion.div
      className="letter-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      role="main"
      aria-label="Convite de formatura - carta fechada"
    >
      <div className="letter-container" ref={letterRef}>
        <div className="letter-envelope">
          <div className="letter-body paper-texture">
            <div className="letter-front">
              <div className="address-area">
                <p className="address-line">Para</p>
                <p className="address-name text-gradient-red">{graduateName}</p>
                <p className="address-detail">Com carinho e alegria</p>
              </div>

              <div className="envelope-decoration">
                <div className="corner-decoration top-left" aria-hidden="true"></div>
                <div className="corner-decoration top-right" aria-hidden="true"></div>
                <div className="corner-decoration bottom-left" aria-hidden="true"></div>
                <div className="corner-decoration bottom-right" aria-hidden="true"></div>
              </div>
            </div>

            <div className="letter-flap" ref={flapRef}>
              <div className="flap-inner">
                <div className="flap-gradient" />
              </div>
              <div className="flap-decoration">
                <motion.button
                  ref={sealRef}
                  className="seal-button"
                  onClick={!isOpening ? onSealClick : undefined}
                  aria-label="Abrir carta - quebrar selo de cera"
                  whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                  whileTap={{ scale: 0.9, rotate: 8 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: 'center bottom' }}
                >
                  <svg className="seal-svg" viewBox="0 0 140 140" aria-hidden="true">
                    <defs>
                      <radialGradient id="waxGold" cx="35%" cy="28%" r="78%">
                        <stop offset="0" stopColor="#fff0a6" />
                        <stop offset="0.38" stopColor="#d7a72f" />
                        <stop offset="0.78" stopColor="#9b6817" />
                        <stop offset="1" stopColor="#6e430b" />
                      </radialGradient>
                      <filter id="waxShadow" x="-30%" y="-30%" width="160%" height="160%">
                        <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#5b3510" floodOpacity="0.32" />
                      </filter>
                    </defs>
                    <path
                      d="M70 7 C82 4 88 12 99 11 C110 10 114 17 122 24 C130 31 125 41 132 51 C138 61 131 70 134 80 C137 91 128 97 126 107 C123 118 111 117 104 126 C96 135 86 129 76 134 C65 139 58 130 48 131 C37 132 33 122 24 118 C14 113 17 102 12 94 C7 84 14 75 10 64 C6 53 16 47 17 37 C18 26 29 25 36 17 C44 8 56 13 70 7 Z"
                      fill="url(#waxGold)"
                      stroke="#6e430b"
                      strokeWidth="2"
                      filter="url(#waxShadow)"
                    />
                    <circle cx="70" cy="70" r="49" fill="none" stroke="#f4d66e" strokeWidth="2" opacity="0.72" />
                    <circle cx="70" cy="70" r="43" fill="none" stroke="#765018" strokeWidth="2" opacity="0.62" />
                    <circle cx="70" cy="70" r="38" fill="none" stroke="#f0c957" strokeWidth="1" opacity="0.55" />
                    <g fill="none" stroke="#6e430b" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M31 62 L70 43 L109 62 L70 81 Z" strokeWidth="3" />
                      <path d="M39 64 L70 78 L101 64" strokeWidth="1.8" opacity="0.85" />
                      <path d="M43 68 V84 C53 94 87 94 97 84 V68" strokeWidth="2.2" />
                      <path d="M98 64 V87" strokeWidth="2.2" />
                      <path d="M98 87 C105 88 107 92 103 96 C99 99 95 95 98 87 Z" fill="#6e430b" strokeWidth="1.5" />
                    </g>
                    <path d="M42 49 Q70 32 98 49" fill="none" stroke="#fff0a6" strokeWidth="2" opacity="0.45" />
                  </svg>
                  <span className="seal-label">TOQUE PARA ABRIR</span>
                </motion.button>
              </div>
            </div>
          </div>

          <div className="letter-shadow" aria-hidden="true"></div>

          <AnimatePresence>
            {!isOpening && (
              <motion.div
                className="instruction-hint"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.8, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 1.5, duration: 0.6 }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
                <span>Toque no selo para abrir</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
