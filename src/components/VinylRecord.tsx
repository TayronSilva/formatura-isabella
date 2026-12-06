import { motion } from 'framer-motion';
import { useAudio } from '../hooks';
import { audioConfig } from '../config';
import './VinylRecord.css';

export default function VinylRecord() {
  const { isPlaying, toggle } = useAudio(audioConfig.src);

  return (
    <motion.div
      className="vinyl-record-wrapper"
      onClick={toggle}
      role="button"
      tabIndex={0}
      aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
      aria-pressed={isPlaying}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggle();
        }
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div
        className={`vinyl-record ${isPlaying ? 'is-playing' : ''}`}
      >
        <div className="vinyl-surface" aria-hidden="true">
          <div className="vinyl-grooves" />
          <div className="vinyl-label">
            <svg className="label-note" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 4v11.5a3.5 3.5 0 1 1-2-3.2V7l8-2v8.5a3.5 3.5 0 1 1-2-3.2V3l-4 1Z" fill="currentColor" />
            </svg>
            <span className="label-title">Celebrar</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
