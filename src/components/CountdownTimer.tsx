import { motion } from 'framer-motion';
import { useCountdown } from '../hooks';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './CountdownTimer.css';

interface CountdownTimerProps {
  targetDate: string;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timeUnits = [
    { value: days, label: 'Dias', key: 'days' },
    { value: hours, label: 'Horas', key: 'hours' },
    { value: minutes, label: 'Minutos', key: 'minutes' },
    { value: seconds, label: 'Segundos', key: 'seconds' },
  ];

  return (
    <motion.div
      ref={ref}
      className="countdown-timer floral-decoration"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-label="Contagem regressiva para a formatura"
      aria-live="polite"
    >
      <div className="timer-container">
        <div className="timer-header">
          <p className="timer-title">Contagem Regressiva</p>
          <p className="timer-subtitle">Para a grande celebração</p>
        </div>

        <div className="timer-grid" role="timer" aria-label="Tempo restante até 14 de fevereiro de 2027">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.key}
              className="timer-unit"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring', damping: 20, stiffness: 150 }}
            >
              <div className="unit-value-wrapper">
                <motion.span
                  className="unit-value"
                  animate={{ rotateX: [0, 90, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {String(unit.value).padStart(2, '0')}
                </motion.span>
              </div>
              <p className="unit-label">{unit.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}