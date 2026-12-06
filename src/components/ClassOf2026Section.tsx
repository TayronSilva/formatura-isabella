import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { placeholderPhotos } from '../config';
import './ClassOf2026Section.css';

interface ClassOf2026SectionProps {
  graduateName: string;
  classYear: string;
}

interface PhotoData {
  id: string;
  src: string;
  alt: string;
  isMain?: boolean;
  hasHeart?: boolean;
}

export default function ClassOf2026Section({ graduateName, classYear }: ClassOf2026SectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const photos = placeholderPhotos;

  const mainPhoto = photos.find((p: PhotoData) => p.isMain) || photos[0];
  const sidePhotos = photos.filter((p: PhotoData) => !p.isMain);

  return (
    <motion.section
      ref={ref}
      className="class-section floral-decoration paper-texture"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="class-title"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 id="class-title" className="section-title text-gradient-red">
            Turma de {classYear}
          </h2>
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <div className="photos-grid">
          <motion.div
            className="main-photo-wrapper"
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ delay: 0.3, type: 'spring', damping: 15, stiffness: 100 }}
            style={{ transformOrigin: 'center bottom' }}
          >
            <PolaroidPhoto
              photo={mainPhoto}
              graduateName={graduateName}
              classYear={classYear}
              isMain={true}
            />
          </motion.div>

          <motion.div
            className="side-photos-wrapper"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {sidePhotos.map((photo: PhotoData, index: number) => (
              <motion.div
                key={photo.id}
                className="side-photo-wrapper"
                initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -1.5 : 1.5, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring', damping: 15, stiffness: 120 }}
                style={{ transformOrigin: 'center bottom' }}
              >
                <PolaroidPhoto
                  photo={photo}
                  graduateName={graduateName}
                  classYear={classYear}
                  isMain={false}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

function PolaroidPhoto({ photo, graduateName, classYear, isMain }: { photo: PhotoData; graduateName: string; classYear: string; isMain: boolean }) {
  return (
    <div
      className={`polaroid-frame paper-texture ${isMain ? 'main-photo' : 'side-photo'} ${photo.hasHeart ? 'has-heart' : ''}`}
      role="img"
      aria-label={photo.alt || `Foto de ${graduateName}`}
    >
      <div className="polaroid-inner">
        <div className="photo-area">
          {photo.src ? (
            <img
              src={photo.src}
              alt={photo.alt || `Foto de ${graduateName}`}
              className="photo-image"
              loading="lazy"
            />
          ) : (
            <div className="photo-placeholder" aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none" stroke="var(--red-primary)" strokeWidth="1.5">
                <circle cx="50" cy="35" r="18" />
                <ellipse cx="50" cy="85" rx="30" ry="25" />
              </svg>
            </div>
          )}
        </div>
        <div className="polaroid-caption">
          {isMain && (
            <>
              <p className="caption-text">Turma de {classYear}</p>
              <span className="photo-bow" aria-hidden="true">
                <img src="/images/laco-semfundo.png" alt="" />
              </span>
            </>
          )}
          {photo.hasHeart && (
            <span className="heart-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="var(--red-cherry)">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </span>
          )}
        </div>
      </div>
      <div className="polaroid-shadow" aria-hidden="true" />
    </div>
  );
}
