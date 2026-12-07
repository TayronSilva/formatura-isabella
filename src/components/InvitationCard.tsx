import { motion } from 'framer-motion';
import './InvitationCard.css';

export default function InvitationCard() {
  return (
    <motion.div
      className="invitation-card floral-decoration paper-texture"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      role="img"
      aria-label="Cartão de convite da formatura"
    >
      <div className="invitation-inner">
        <div className="invitation-header">
          <div className="ribbon-top" aria-hidden="true">
            <svg viewBox="0 0 100 30" fill="var(--red-cherry)">
              <path d="M50 0 L100 15 L50 30 L0 15 Z" />
              <circle cx="50" cy="15" r="8" fill="var(--gold)" opacity="0.8" />
            </svg>
          </div>
          <p className="invitation-label">CONVITE</p>
        </div>

        <div className="invitation-body">
          <p className="invitation-text">
            Você está convidado para celebrar
          </p>
          <p className="invitation-highlight text-gradient-red">
            a formatura de Isabella Pires
          </p>
          <p className="invitation-detail">
            Curso de Automação • Turma 2026
          </p>
        </div>

        <div className="invitation-footer">
          <div className="divider" aria-hidden="true">
            <span className="divider-heart">♥</span>
          </div>
        </div>
      </div>

      <div className="card-border" aria-hidden="true" />
    </motion.div>
  );
}
