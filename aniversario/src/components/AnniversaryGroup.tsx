import { ArrowRight } from 'lucide-react';

export default function AnniversaryGroup() {
  return (
    <section id="grupo-aniversario" className="anniversary-group">
      <div className="anniversary-group-panel">
        <div className="anniversary-group-copy">
          <p className="anniversary-group-label">Uma comemoração. Uma oferta especial.</p>
          <h2>A próxima etapa<br />acontece no grupo.</h2>
          <p>Estamos celebrando 3 anos do MBA em Inteligência de Dados Ambientais. E é no grupo da ação que você vai conhecer a oferta de aniversário.</p>
          <p>Ao entrar, você receberá os detalhes da oferta e as condições para participar.</p>
        </div>
        <div className="anniversary-group-invite">
          <h3>Faça parte dessa comemoração</h3>
          <p>Seu próximo passo é entrar no grupo e acompanhar a apresentação da oferta.</p>
          <button type="button" className="bg-brand-gradient anniversary-group-button" aria-disabled="true">
            Entrar no grupo <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
