import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './DateInvitationCard.css';

interface DateInvitationCardProps {
  date: string;
}

export default function DateInvitationCard({ date }: DateInvitationCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="date-invitation-card floral-decoration paper-texture"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      role="img"
      aria-label={`Cartão de convite com data ${date}`}
    >
      <div className="card-frame">
        <div className="card-border" aria-hidden="true" />
        
        <div className="card-content">
          <div className="card-header">
            <div className="graduation-cap" aria-hidden="true">
              <svg viewBox="0 0 100 80" fill="none">
                <path d="M8 31 50 10l42 21-42 22L8 31Z" fill="var(--red-primary)" />
                <path d="M25 40v15c14 10 36 10 50 0V40L50 53 25 40Z" fill="var(--red-wine)" />
                <path d="M91 32v22" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
                <path d="M91 53c-7 4-7 11 0 15 7-4 7-11 0-15Z" fill="var(--gold)" />
              </svg>
            </div>
            
            <p className="card-title text-gradient-red">
              Você está convidado(a) para celebrar!
            </p>
          </div>

          <div className="card-divider" aria-hidden="true">
            <span className="divider-heart">♥</span>
          </div>

          <motion.p className="card-date" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: 'spring', stiffness: 200, damping: 15 }}>
            {date}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
