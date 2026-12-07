import { motion } from 'framer-motion';
import { eventConfig, placeholderPhotos } from '../config';
import './GraduatePhoto.css';

export default function GraduatePhoto() {
  const photo = placeholderPhotos[0];

  return (
    <motion.div
      className="graduate-photo polaroid-frame paper-texture"
      initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, rotate: -2 }}
      transition={{ type: 'spring', damping: 15, stiffness: 100 }}
      style={{ transformOrigin: 'center bottom' }}
      role="img"
      aria-label={`Fotografia da formanda ${eventConfig.graduateName || 'Isabella Pires'}`}
    >
      <div className="polaroid-inner">
        <div className="photo-area">
          {photo?.src ? (
            <img
              src={photo.src}
              alt={photo.alt || `Foto de ${eventConfig.graduateName || 'Isabella Pires'}`}
              className="photo-image"
              loading="lazy"
            />
          ) : (
            <div className="photo-placeholder" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none" stroke="var(--red-primary)" strokeWidth="1.5">
                <circle cx="50" cy="35" r="18" />
                <ellipse cx="50" cy="85" rx="30" ry="25" />
                <path d="M30 85 Q50 65 70 85" stroke="var(--red-cherry)" strokeWidth="2" fill="none" opacity="0.5" />
              </svg>
            </div>
          )}
        </div>
        <div className="polaroid-caption">
          <p className="caption-text">Turma de 2026</p>
        </div>
      </div>
      <div className="polaroid-shadow" aria-hidden="true" />
    </motion.div>
  );
}
