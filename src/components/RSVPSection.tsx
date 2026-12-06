import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './RSVPSection.css';

const festaLabUrl = 'https://festalab.com.br/baile-dos-formandos-automacao-industrial-2026';

export default function RSVPSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className="rsvp-section floral-decoration paper-texture"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="rsvp-title"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 id="rsvp-title" className="section-title text-gradient-red">
            Confirmação de presença
          </h2>
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <motion.div
          className="rsvp-card card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="rsvp-invite">Confirme sua presença pelo FestaLab.</p>
          <motion.a
            className="rsvp-open-btn btn-primary"
            href={festaLabUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Confirmar presença</span>
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
