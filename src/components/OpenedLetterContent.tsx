import GraduatePhoto from './GraduatePhoto';
import VinylRecord from './VinylRecord';
import './OpenedLetterContent.css';

export default function OpenedLetterContent() {
  return (
    <section className="opened-letter-section" aria-label="Carta aberta da formatura">
      {/* Conteúdo principal: foto, convite e musica */}
      <div className="letter-content-wrapper">
        {/* Foto da formanda */}
        <div className="letter-photo">
          <GraduatePhoto />
        </div>

        {/* Convite */}
        <div className="invitation-card">
          <p className="invitation-label">CONVITE</p>
          <p className="invitation-text">Você está convidado para celebrar</p>
          <p className="invitation-highlight">a formatura de Isabella Pires</p>
          <p className="invitation-detail">Curso de Automação • Turma 2026</p>
        </div>

      </div>

      {/* Disco no canto inferior direito da abertura */}
      <div className="vinyl-side">
        <p className="vinyl-prompt">Toque no disco para ouvir a música</p>
        <VinylRecord />
      </div>

      {/* Seta para baixo */}
      <div className="scroll-down" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 6 12 12 6 6" />
        </svg>
        <span>Role para ver mais</span>
      </div>
    </section>
  );
}
