import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './GraduationPoster.css';

interface GraduationPosterProps {
  graduateName: string;
  courseName: string;
}

export default function GraduationPoster({ graduateName, courseName }: GraduationPosterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="graduation-poster paper-texture"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      role="img"
      aria-label={`Cartaz de formatura em homenagem a ${graduateName}`}
    >
      <div className="poster-frame">
        <div className="poster-border" aria-hidden="true">
          <div className="corner top-left" />
          <div className="corner top-right" />
          <div className="corner bottom-left" />
          <div className="corner bottom-right" />
        </div>

        <div className="poster-content">
          <div className="poster-header">
            <p className="poster-title-line">FESTA DE FORMATURA</p>
            <p className="poster-subtitle">Em homenagem a</p>
            
            <motion.h1 className="poster-name text-gradient-red">
              {graduateName}
            </motion.h1>
            
            <p className="poster-course text-gradient-gold">
              {courseName}
            </p>
            
          </div>

          <div className="poster-footer">
            <div className="divider gold-detail" aria-hidden="true" />
            <p className="poster-details">
              Turma de 2026
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
