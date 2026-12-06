import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { openGoogleMaps } from '../utils/calendar';
import { eventConfig } from '../config';
import './LocationSection.css';

interface LocationSectionProps {
  config: typeof eventConfig;
}

export default function LocationSection({ config }: LocationSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleOpenMaps = () => {
    if (config.venueAddress && config.venueAddress !== 'A definir') {
      openGoogleMaps(config.venueAddress);
    }
  };

  return (
    <motion.section
      ref={ref}
      className="location-section paper-texture"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: isInView ? 0.2 : 0 }}
      aria-labelledby="location-title"
    >
      <div className="section-container">
        <div className="section-header">
          <h2 id="location-title" className="section-title text-gradient-red">
            Local da celebração
          </h2>
          <div className="divider gold-detail" aria-hidden="true" />
        </div>

        <div className="location-card card">
          <div className="location-info">
            <div className="location-details">
              <p className="venue-name">
                {config.venueName || 'A definir'}
              </p>
              <address className="venue-address">
                {config.venueAddress || 'Endereço a ser confirmado'}
              </address>
              {config.time && (
                <p className="venue-time">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </svg>
                  A partir das {config.time}
                </p>
              )}
            </div>
          </div>

          {config.venueAddress && config.venueAddress !== 'A definir' && (
            <motion.button
              className="maps-btn btn-primary"
              onClick={handleOpenMaps}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Ver ${config.venueName} no mapa`}
            >
              <span>Ver no mapa</span>
            </motion.button>
          )}
        </div>

        {(!config.venueAddress || config.venueAddress === 'A definir') && (
          <p className="location-note">
            As informações de local e horário serão divulgadas em breve.
          </p>
        )}
      </div>
    </motion.section>
  );
}
