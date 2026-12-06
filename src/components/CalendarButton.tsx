import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { openGoogleCalendar } from '../utils/calendar';
import { eventConfig } from '../config';
import './CalendarButton.css';

interface CalendarButtonProps {
  config: typeof eventConfig;
}

export default function CalendarButton({ config }: CalendarButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleGoogleCalendar = () => {
    openGoogleCalendar(config);
  };

  return (
    <motion.div
      ref={ref}
      className="calendar-button-section"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: isInView ? 0.3 : 0 }}
    >
      <div className="calendar-options">
        <motion.button
          className="calendar-btn btn-primary"
          onClick={handleGoogleCalendar}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Adicionar ao calendário"
        >
          <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
          </svg>
          <span>Adicionar ao calendário</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
