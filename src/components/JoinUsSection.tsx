import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import './JoinUsSection.css';

export default function JoinUsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.section
      ref={ref}
      className="join-us-section"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="join-us-title"
    >
      <div className="section-container">
        <div className="section-header">
          <div className="section-title-wrapper">
            <h2 id="join-us-title" className="section-title text-gradient-red">
              Junte-se a nós!
            </h2>
          </div>
          
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <motion.p
          className="section-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          "Você está convidado(a) para celebrar esse momento tão especial."
        </motion.p>

      </div>
    </motion.section>
  );
}
