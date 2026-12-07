import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  ExternalLink,
  Heart,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import './App.css';
import GiftIdeasSection from './components/GiftIdeasSection';

const RSVP_URL = 'https://festalab.com.br/baile-dos-formandos-automacao-industrial-2026';
const MAPS_URL = 'https://maps.google.com/?q=Majestic+Casa+de+Festas,+R.+G%C3%ADlson,+210,+Nova+Igua%C3%A7u,+RJ';
const PHOTOS = [
  { src: '/images/isabella-galeria-primeira.png', alt: 'Isabella Pires sentada em uma cadeira verde, erguendo o diploma' },
  { src: '/images/isabella-nova-3.png', alt: 'Isabella Pires em pé erguendo o diploma de formatura' },
  { src: '/images/isabella-galeria-terceira.png', alt: 'Isabella Pires com beca e faixa vermelha, em retrato com fundo escuro' },
  { src: '/images/isabella-galeria-familia.png', alt: 'Isabella Pires com os pais em uma foto de família' },
];

function useEventCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const difference = Math.max(0, new Date(2027, 1, 14, 18, 0, 0).getTime() - now);
  return [
    { value: Math.floor(difference / 86_400_000), label: 'dias' },
    { value: Math.floor((difference % 86_400_000) / 3_600_000), label: 'horas' },
    { value: Math.floor((difference % 3_600_000) / 60_000), label: 'minutos' },
    { value: Math.floor((difference % 60_000) / 1_000), label: 'segundos' },
  ];
}

function Wave({ fill = 'var(--paper)' }: { fill?: string }) {
  return (
    <svg className="wave" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 38 C190 102 355 100 542 54 C760 0 903 8 1086 47 C1224 77 1332 81 1440 42 V100 H0Z" fill={fill} />
    </svg>
  );
}

function Cap({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 55" fill="none" aria-hidden="true">
      <path d="M4 19 40 5l36 14-36 15L4 19Z" fill="currentColor" />
      <path d="M17 25v13c13 10 33 10 46 0V25L40 35 17 25Z" fill="currentColor" opacity=".78" />
      <path d="M73 20v19" stroke="currentColor" strokeWidth="2" />
      <circle cx="73" cy="42" r="3" fill="currentColor" />
    </svg>
  );
}

function FebruaryCalendar() {
  const cells = [...Array(1).fill(null), ...Array.from({ length: 28 }, (_, i) => i + 1)];
  return (
    <div className="calendar-card" aria-label="Calendário de fevereiro de 2027, dia 14 destacado">
      <div className="calendar-heading"><CalendarDays size={19} /><span>Fevereiro</span><span className="calendar-year">2027</span></div>
      <div className="calendar-grid calendar-weekdays" aria-hidden="true">
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => <span key={`${day}-${i}`}>{day}</span>)}
      </div>
      <div className="calendar-grid">
        {cells.map((day, i) => <span key={i} className={day === 14 ? 'calendar-day is-event' : 'calendar-day'}>{day}</span>)}
      </div>
      <p className="calendar-caption"><span /> 14 · dia da nossa festa</p>
    </div>
  );
}

function MusicDisc() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/ribs.mp3" loop preload="none" onPause={() => setIsPlaying(false)} onPlay={() => setIsPlaying(true)} />
      <button className={`music-disc${isPlaying ? ' is-playing' : ''}`} onClick={toggleMusic} aria-label={isPlaying ? 'Pausar música' : 'Tocar Ribs, de Lorde'} title={isPlaying ? 'Pausar música' : 'Tocar Ribs, de Lorde'}>
        <span className="disc-grooves" aria-hidden="true" />
        <span className="disc-label"><span>{isPlaying ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}</span><small>Ribs</small></span>
      </button>
    </>
  );
}

function GuestGuidePage() {
  return (
    <div className="site-shell guide-page-shell">
      <header className="site-header">
        <a className="brand-mark" href="/" aria-label="Página principal de Isabella Pires">IP</a>
        <span>Isabella Pires · 14.02.2027</span>
        <a className="header-rsvp" href="/"><ArrowLeft size={15} /> Voltar ao convite</a>
      </header>
      <main className="guide-page">
        <section className="guest-guide standalone-guide dark-section">
          <div className="section-heading centered light-heading">
            <span className="section-kicker">Um recadinho para você</span>
            <h2>Manual do<br /><em>convidado.</em></h2>
          </div>
          <div className="guide-list">
            <p><span>01</span> Confirme sua presença pelo FestaLab.</p>
            <p><span>02</span> Confira o endereço e planeje sua chegada.</p>
            <p><span>03</span> Não economize nas fotos e nos vídeos: registre os melhores momentos.</p>
            <p><span>04</span> Esteja preparado para dançar muito.</p>
            <p><span>05</span> Não me deixe esperando na pista de dança!</p>
            <p><span>06</span> E, principalmente, aproveite cada segundo.</p>
          </div>
          <p className="guide-note guide-color-note"><strong>Sobre o traje:</strong> os tons de vermelho são reservados às pessoas formandas. Por favor, escolha outra cor para a sua roupa.</p>
          <p className="guide-note">Algumas recomendações para que tudo saia como planejado — e para a gente celebrar sem pressa.</p>
          <a className="primary-link guide-return" href="/"><ArrowLeft size={17} /> Voltar à página principal</a>
        </section>
      </main>
      <footer className="site-footer"><span>Isabella Pires · Automação Industrial · 2027</span></footer>
    </div>
  );
}

function HomePage() {
  const countdown = useEventCountdown();

  return (
    <div className="site-shell">
          <header className="site-header">
            <a className="brand-mark" href="#inicio" aria-label="Isabella Pires, início">IP</a>
            <span>Isabella Pires · 14.02.2027</span>
            <a className="header-rsvp" href={RSVP_URL} target="_blank" rel="noreferrer">Confirmar <ArrowUpRight size={15} /></a>
          </header>

          <main>
            <section className="opening-story" id="inicio">
              <div className="story-copy">
                <span className="section-kicker">Com orgulho e alegria</span>
                <h1>Uma nova etapa.<br /><em>Uma grande celebração.</em></h1>
                <p>Durante muito tempo, imaginei como seria chegar até aqui. Agora que esse momento se aproxima, percebo que a felicidade de realizar um sonho está também em poder compartilhá-lo com as pessoas que amo. É com o coração cheio de gratidão que convido você a celebrar comigo um dos dias mais especiais da minha vida.</p>
                <a className="text-link" href="#contagem">Conheça os detalhes <ArrowDown size={16} /></a>
              </div>
              <div className="portrait-stage">
                <span className="portrait-monogram" aria-hidden="true">IP</span>
                <span className="orbit orbit-one" aria-hidden="true" />
                <img src="/images/isabella-nova-1.png" alt="Isabella Pires sorrindo sentada em uma cadeira de formatura" />
                <div className="portrait-caption"><span>Isabella Pires</span><small>Formanda em Automação Industrial</small></div>
              </div>
              <Wave fill="var(--paper)" />
            </section>

            <section className="countdown-section" id="contagem">
              <div className="section-heading centered">
                <span className="section-kicker">Guarde esta data</span>
                <h2>O próximo capítulo<br /><em>começa em breve.</em></h2>
                <p className="countdown-intro">Foram anos que, enquanto eram vividos, pareciam intermináveis. Hoje, olhando para trás, tenho a sensação de que tudo passou depressa demais. Entre tantas lembranças, descobertas e despedidas, aproxima-se o dia em que poderei celebrar tudo o que vivi e brindar a tudo o que ainda me espera.</p>
              </div>
              <div className="countdown" role="timer" aria-label="Contagem regressiva para 14 de fevereiro de 2027">
                {countdown.map(({ value, label }) => <div className="count-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}
              </div>
              <p className="countdown-date"><CalendarDays size={16} /> Domingo, 14 de fevereiro de 2027</p>
              <Wave fill="var(--wine)" />
            </section>

            <section className="message-section dark-section">
              <div className="message-mark" aria-hidden="true"><Sparkles size={20} /></div>
              <p className="message-quote">“Cada passo até aqui carrega uma história. Quero celebrar essa conquista ao lado de quem também faz parte dela.”</p>
              <span className="message-signature">Com carinho, Isabella Pires</span>
              <Wave fill="var(--paper)" />
            </section>

            <section className="event-section" id="detalhes">
              <p className="family-invite">Quando imagino esse dia, penso nos abraços, nas risadas, nas fotografias e em todas as pequenas coisas que farão dele uma lembrança especial. Mais do que celebrar uma conquista, quero celebrar a felicidade de estar cercada por pessoas que fazem parte da minha vida. Espero, de coração, que você possa estar comigo.</p>
              <div className="section-heading">
                <span className="section-kicker">Nos encontramos lá</span>
                <h2>Uma noite para<br /><em>guardar na memória.</em></h2>
              </div>
              <div className="event-layout">
                <div className="event-details">
                  <div className="event-detail"><span className="detail-icon"><CalendarDays size={20} /></span><div><small>Data</small><strong>14 de fevereiro de 2027</strong><span>Domingo</span></div></div>
                  <div className="event-detail"><span className="detail-icon"><Clock3 size={20} /></span><div><small>Horário</small><strong>A partir das 18h</strong></div></div>
                  <div className="event-detail"><span className="detail-icon"><MapPin size={20} /></span><div><small>Local</small><strong>Majestic Casa de Festas</strong><span>R. Gílson, 210 · Vila Iracema<br />Nova Iguaçu · RJ</span></div></div>
                  <a className="outline-link" href={MAPS_URL} target="_blank" rel="noreferrer">Ver no mapa <ExternalLink size={15} /></a>
                </div>
                <FebruaryCalendar />
              </div>
              <Wave fill="var(--rosewash)" />
            </section>

            <section className="family-section" id="agradecimentos">
              <div className="section-heading centered">
                <span className="section-kicker">Quem esteve ao meu lado</span>
                <h2>Essa conquista<br /><em>também é de vocês.</em></h2>
              </div>
              <div className="family-frame">
                <figure className="family-photo-frame"><img src="/images/familia-isabella.png" alt="Isabella Pires ao lado dos pais" /><figcaption>Meus patrocinadores favoritos</figcaption></figure>
                <div className="family-copy">
                  <p>Aos meus pais, que fizeram dos meus sonhos uma extensão dos seus. Que, tantas vezes, colocaram minhas necessidades antes das próprias e encontraram maneiras de me oferecer oportunidades que talvez nem eles tenham tido.</p>
                  <p>Quanto mais cresço, mais compreendo a grandeza dos pequenos gestos de vocês. Começo a entender que muito do que recebi com tanta naturalidade custou esforço, tempo e renúncia.</p>
                  <p>Espero que, ao me verem vivendo este momento, sintam pelo menos uma parte do orgulho que sinto por ser filha de vocês. De todas as coisas bonitas que a vida ainda pode me oferecer, nenhuma será maior do que o privilégio de ter vocês como meus pais.</p>
                  <p>Essa conquista é tão minha quanto de vocês. Amo vocês infinitamente.</p>
                </div>
              </div>
              <div className="second-portrait"><img src="/images/isabella-trabalho-atualizada.png?v=2" alt="Selfie descontraída de Isabella Pires" /><span>Acabou o patrocínio… agora vou ter que trabalhar!</span></div>
              <Wave fill="var(--wine)" />
            </section>

            <section className="celebration-section dark-section" id="celebrar">
              <div className="section-heading centered light-heading">
                <span className="section-kicker">Mas, antes disso…</span>
                <h2>Vamos<br /><em>comemorar!</em></h2>
              </div>
              <div className="celebration-photo"><img src="/images/isabella-celebracao.png" alt="Isabella Pires com beca e capelo, pronta para comemorar" /><Heart className="celebration-heart" size={25} fill="currentColor" aria-hidden="true" /></div>
              <Wave fill="var(--paper)" />
            </section>

            <section className="gallery-section" id="galeria">
              <div className="section-heading centered">
                <span className="section-kicker">Turma 2026</span>
                <h2>Memórias de<br /><em>uma conquista.</em></h2>
              </div>
              <div className="photo-gallery">
                {PHOTOS.map((photo, index) => <figure className={`gallery-photo gallery-photo-${index + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /></figure>)}
              </div>
              <Wave fill="var(--rosewash)" />
            </section>

            <GiftIdeasSection />

            <section className="rsvp-section" id="presenca">
              <div className="rsvp-seal" aria-hidden="true"><Check size={22} /></div>
              <span className="section-kicker">Sua presença vai deixar tudo mais especial</span>
              <h2>Vem celebrar<br /><em>com a gente?</em></h2>
              <p>Confirme sua presença pelo convite da festa.</p>
              <a className="primary-link" href={RSVP_URL} target="_blank" rel="noreferrer">Confirmar presença <ArrowUpRight size={17} /></a>
              <Wave fill="var(--wine)" />
            </section>

            <section className="manual-teaser dark-section" id="manual">
              <div className="section-heading centered light-heading">
                <span className="section-kicker">Um recadinho para você</span>
                <h2>Manual do<br /><em>convidado.</em></h2>
                <p>Algumas recomendações para que tudo saia como planejado — e para a gente celebrar sem pressa.</p>
                <a className="primary-link" href="/manual-do-convidado">Abrir o manual <ArrowUpRight size={17} /></a>
              </div>
              <Wave fill="var(--paper)" />
            </section>

            <section className="closing-section">
              <span className="closing-monogram" aria-hidden="true">IP</span>
              <p>Com carinho,</p>
              <h2>Isabella Pires</h2>
              <span className="closing-course">Automação Industrial · 2027</span>
              <div className="closing-date">14 <i /> 02 <i /> 27</div>
              <span className="closing-cap"><Cap /></span>
            </section>
          </main>

          <footer className="site-footer">
            <span>Isabella Pires · Automação Industrial · 2027</span>
            <a href="#inicio" aria-label="Voltar ao início"><ArrowUpRight size={16} /></a>
          </footer>
          <MusicDisc />
    </div>
  );
}

function App() {
  return window.location.pathname.replace(/\/$/, '') === '/manual-do-convidado'
    ? <GuestGuidePage />
    : <HomePage />;
}

export default App;
