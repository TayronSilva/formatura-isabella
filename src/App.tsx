import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ClosedLetter from './components/ClosedLetter';
import OpenedLetterContent from './components/OpenedLetterContent';
import GraduationPoster from './components/GraduationPoster';
import JoinUsSection from './components/JoinUsSection';
import DateInvitationCard from './components/DateInvitationCard';
import CountdownTimer from './components/CountdownTimer';
import CalendarButton from './components/CalendarButton';
import LocationSection from './components/LocationSection';
import ClassOf2026Section from './components/ClassOf2026Section';
import GiftIdeasSection from './components/GiftIdeasSection';
import RSVPSection from './components/RSVPSection';
import { eventConfig, graduateName } from './config';
import './App.css';

type AppStage = 'closed' | 'opening' | 'opened';

function App() {
  const [stage, setStage] = useState<AppStage>('closed');

  const handleSealClick = () => {
    setStage('opening');
    setTimeout(() => {
      window.scrollTo(0, 0);
      setStage('opened');
    }, 2500);
  };

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {stage === 'closed' && (
          <ClosedLetter
            key="closed-letter"
            onSealClick={handleSealClick}
            graduateName={graduateName}
          />
        )}
        
        {stage === 'opening' && (
          <motion.div
            key="opening-transition"
            className="opening-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ClosedLetter
              graduateName={graduateName}
              isOpening={true}
              onSealClick={handleSealClick}
            />
          </motion.div>
        )}
        
        {stage === 'opened' && (
          <motion.div
            key="main-content"
            className="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <header className="header">
              <div className="header-content">
                <h1 className="header-title">
                  <span className="text-gradient-red">{graduateName}</span>
                </h1>
                <p className="header-subtitle">Formatura em {eventConfig.courseName || 'Automação'} • Turma {eventConfig.classYear || '2026'}</p>
              </div>
            </header>

            <main className="main">
              <OpenedLetterContent />
              
              <section className="section" id="poster">
                <GraduationPoster graduateName={graduateName} courseName="Automação" />
              </section>

              <section className="section" id="join-us">
                <JoinUsSection />
              </section>

              <section className="section" id="date-card">
                <DateInvitationCard date="14/02/2027" />
              </section>

              <section className="section" id="countdown">
                <CountdownTimer targetDate="2027-02-14" />
                <div className="calendar-wrapper">
                  <CalendarButton config={eventConfig} />
                </div>
              </section>

              <section className="section" id="location">
                <LocationSection config={eventConfig} />
              </section>

              <section className="section" id="class-2026">
                <ClassOf2026Section graduateName={graduateName} classYear="2026" />
              </section>

              <section className="section" id="gifts">
                <GiftIdeasSection />
              </section>

              <section className="section" id="rsvp">
                <RSVPSection />
              </section>
            </main>

            <footer className="footer">
              <p>Feito com carinho para celebrar a conquista de <strong>{graduateName}</strong></p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
