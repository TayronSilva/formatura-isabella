import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './AttireSection.css';

export default function AttireSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className="attire-section"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="attire-title"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 id="attire-title" className="section-title text-gradient-red">
            Traje
          </h2>
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <motion.div
          className="attire-card card paper-texture"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="attire-text">
            "Uma ocasião especial merece uma produção especial. Prepare-se para celebrar esse momento inesquecível!"
          </p>

          <div className="attire-hint">
            <p>Dress code: Elegante</p>
            <p className="attire-detail">Detalhes sobre o traje sugerido serão enviados próximo à data.</p>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
