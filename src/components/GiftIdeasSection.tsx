import { ExternalLink } from 'lucide-react';

export default function GiftIdeasSection() {
  return (
    <section className="gifts-section" id="presentes" aria-labelledby="gifts-title">
      <div className="section-heading centered">
        <span className="section-kicker">Se quiser presentear</span>
        <h2 id="gifts-title">Ideias de<br /><em>presentes.</em></h2>
        <p>Sua presença já será um presente muito especial. Se quiser presentear a formanda, deixamos nossas sugestões em uma lista única.</p>
      </div>
      <a
        className="primary-link gift-list-link"
        href="https://www.amazon.com.br/hz/wishlist/ls/39T1QS50NOXH?ref_=wl_share"
        target="_blank"
        rel="noreferrer"
      >
        Ver lista de presentes <ExternalLink size={16} />
      </a>
    </section>
  );
}
