import { anniversaryGroupUrl } from '../config/campaign';
import groupArtwork from '../assets/grupo-aniversario-mba-sem-brilho.png';
import { MessageCircle, VolumeX, CalendarDays, Clock3, Sparkles, ArrowRight } from 'lucide-react';

const steps = [
  { icon: MessageCircle, text: 'Ao clicar no botão, você será direcionado ao grupo da Turma Comemorativa de 3 anos do MBA em Inteligência de Dados Ambientais no WhatsApp.' },
  { icon: VolumeX, text: 'O grupo será silencioso: somente a equipe Ambiental Pro enviará mensagens com as informações da ação.' },
  { icon: CalendarDays, text: 'As informações sobre a turma comemorativa começam a ser enviadas no grupo a partir do dia 07/12.' },
  { icon: Clock3, text: 'A oferta de aniversário será revelada no grupo no dia 10/12, às 9h da manhã (horário de Brasília).' },
  { icon: Sparkles, text: 'Somente quem estiver no grupo terá acesso à oferta comemorativa dos 3 anos do MBA.' },
];

export default function AnniversaryGroup() {
  return (
    <section id="grupo-aniversario" className="anniversary-group">
      <div className="anniversary-group-layout">
        <div className="anniversary-group-art">
          <img
            src={groupArtwork}
            alt="Grupo da Turma Comemorativa de 3 anos do MBA IDA: informações a partir de 7 de dezembro e oferta em 10 de dezembro, às 9h."
            loading="lazy"
            width="1309"
            height="1202"
          />
        </div>
        <div className="anniversary-group-details">
          <h2>Como vai funcionar</h2>
          <ul>
            {steps.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={21} aria-hidden="true" />
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <a href={anniversaryGroupUrl} className="bg-brand-gradient anniversary-group-button">
            Participar dos 3 anos do MBA <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
