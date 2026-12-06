import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './GiftIdeasSection.css';

export default function GiftIdeasSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className="gifts-section"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="gifts-title"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 id="gifts-title" className="section-title text-gradient-red">
            Ideias de presentes
          </h2>
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <motion.div
          className="gifts-card card paper-texture"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="gifts-text">
            Sua presença já será um presente muito especial. Se quiser presentear a formanda, deixamos nossas sugestões em uma lista única.
          </p>

          <div className="gifts-coming">
            <a
              className="gift-list-link"
              href="https://www.amazon.com.br/hz/wishlist/ls/39T1QS50NOXH?ref_=wl_share"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver lista de presentes
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M14 3h7v7M10 14 21 3M19 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h7" />
              </svg>
            </a>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
