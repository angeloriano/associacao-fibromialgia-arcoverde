import { useState, type FormEvent } from 'react';
import { ArrowRight, Heart, Sparkles, Users, MapPin, Check, Eye, ExternalLink } from 'lucide-react';
import {
  CARE_PILLARS,
  DEVELOPER_CREDIT,
  ROOM_CHAPTERS,
  type RoomId,
} from '../data/associationData';
import { TeamSection } from './TeamSection';

interface RoomOverlayProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  onOpenOfficialCard: (url: string, title: string) => void;
}

export function RoomOverlay({
  activeRoom,
  onSelectRoom,
  onOpenOfficialCard,
}: RoomOverlayProps) {
  const chapter = ROOM_CHAPTERS.find((c) => c.id === activeRoom) || ROOM_CHAPTERS[0];

  const [interestType, setInterestType] = useState<'associado' | 'profissional' | 'apoiador'>('associado');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className={`room-stage room-${activeRoom}`}>
      {/* 01 · HERO SANCTUARY */}
      {activeRoom === 'inicio' && (
        <section className="hero-layout" key="inicio">
          <div className="hero-top-badge glass-pill">
            <span className="hero-dot" />
            <span>{chapter.eyebrow}</span>
          </div>

          <div className="hero-bottom-block">
            <div className="hero-copy glass-card">
              <p className="editorial-eyebrow">Associação de Fibromialgia de Arcoverde</p>
              <h1 className="hero-title font-editorial">
                {chapter.titlePrefix} <em>{chapter.titleItalic}</em>
              </h1>
              <p className="hero-subtitle">{chapter.subtitle}</p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="primary-pill"
                  onClick={() => onSelectRoom('equipe')}
                >
                  <span>Conhecer a Equipe Oficial</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="glass-pill secondary-pill"
                  onClick={() => onSelectRoom('associacao')}
                >
                  <span>Nossa História</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02 · A ASSOCIAÇÃO */}
      {activeRoom === 'associacao' && (
        <section className="side-layout side-left" key="associacao">
          <div className="content-panel glass-card panel-scroll">
            <span className="editorial-eyebrow">{chapter.eyebrow}</span>
            <h2 className="section-title font-editorial">
              {chapter.titlePrefix} <em>{chapter.titleItalic}</em>
            </h2>
            <p className="section-lead">{chapter.subtitle}</p>

            <div className="crest-feature-box">
              <img
                src="./images/logo-clean.png"
                alt="Brasão da Associação de Fibromialgia de Arcoverde"
                className="crest-feature-img"
              />
              <div className="crest-feature-copy">
                <strong>Simbologia do Nosso Brasão</strong>
                <p>
                  O coração verde e roxo une esperança e conscientização; a mulher de braços abertos e as três borboletas celebram leveza e superação sobre as serras de Arcoverde.
                </p>
                <button
                  type="button"
                  className="inline-link-btn"
                  onClick={() =>
                    onOpenOfficialCard(
                      './images/logo-original.jpg',
                      'Brasão Oficial — Associação de Fibromialgia de Arcoverde'
                    )
                  }
                >
                  <Eye size={13} />
                  <span>Ampliar brasão oficial</span>
                </button>
              </div>
            </div>

            <div className="mission-mini-grid">
              <div className="mini-stat">
                <Heart size={16} className="mini-stat-icon" />
                <strong>Acolhimento Humano</strong>
                <span>Escuta sem julgamentos para quem convive com dores crônicas.</span>
              </div>
              <div className="mini-stat">
                <Users size={16} className="mini-stat-icon" />
                <strong>Rede Multidisciplinar</strong>
                <span>Profissionais oficiais integrados em fisioterapia e nutrição.</span>
              </div>
              <div className="mini-stat">
                <Sparkles size={16} className="mini-stat-icon" />
                <strong>Visibilidade em Arcoverde</strong>
                <span>Ações educativas, direitos e qualidade de vida no Sertão.</span>
              </div>
            </div>

            <div className="panel-footer-cta">
              <button
                type="button"
                className="primary-pill"
                onClick={() => onSelectRoom('equipe')}
              >
                <span>Ver Profissionais Oficiais</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 03 · EQUIPE OFICIAL */}
      {activeRoom === 'equipe' && (
        <section className="team-layout" key="equipe">
          <div className="team-layout-inner panel-scroll">
            <div className="team-header-strip glass-card">
              <div>
                <span className="editorial-eyebrow">{chapter.eyebrow}</span>
                <h2 className="section-title font-editorial">
                  {chapter.titlePrefix} <em>{chapter.titleItalic}</em>
                </h2>
              </div>
              <p className="team-header-sub">{chapter.subtitle}</p>
            </div>

            <TeamSection onOpenOfficialCard={onOpenOfficialCard} />
          </div>
        </section>
      )}

      {/* 04 · CAMINHOS DE CUIDADO */}
      {activeRoom === 'cuidados' && (
        <section className="stairs-layout" key="cuidados">
          <div className="stairs-header glass-card">
            <span className="editorial-eyebrow">{chapter.eyebrow}</span>
            <h2 className="section-title font-editorial">
              {chapter.titlePrefix} <em>{chapter.titleItalic}</em>
            </h2>
            <p className="section-lead">{chapter.subtitle}</p>
          </div>

          <div className="pillars-grid panel-scroll">
            {CARE_PILLARS.map((pillar) => (
              <article key={pillar.number} className="pillar-card glass-card">
                <div className="pillar-top">
                  <span className="pillar-num font-editorial">{pillar.number}</span>
                  <span className="pillar-tag">{pillar.tag}</span>
                </div>
                <h3 className="pillar-title font-editorial">{pillar.title}</h3>
                <span className="pillar-sub">{pillar.subtitle}</span>
                <p className="pillar-desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 05 · FAÇA PARTE */}
      {activeRoom === 'participar' && (
        <section className="side-layout side-right" key="participar">
          <div className="content-panel glass-card panel-scroll">
            <span className="editorial-eyebrow">{chapter.eyebrow}</span>
            <h2 className="section-title font-editorial">
              {chapter.titlePrefix} <em>{chapter.titleItalic}</em>
            </h2>
            <p className="section-lead">{chapter.subtitle}</p>

            <div className="location-chip glass-pill">
              <MapPin size={15} className="accent-purple-icon" />
              <span>Arcoverde · Pernambuco · Sertão do Moxotó</span>
            </div>

            {!submitted ? (
              <form className="join-form" onSubmit={handleJoinSubmit}>
                <div className="role-selector" role="group" aria-label="Como deseja participar">
                  {(
                    [
                      { id: 'associado', label: 'Quero me associar' },
                      { id: 'profissional', label: 'Sou profissional' },
                      { id: 'apoiador', label: 'Familiar / Apoiador' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`role-chip ${interestType === opt.id ? 'is-active' : ''}`}
                      onClick={() => setInterestType(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <label className="field-group">
                  <span>Seu nome completo</span>
                  <input
                    type="text"
                    required
                    placeholder="Ex.: Maria José da Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="field-group">
                  <span>WhatsApp ou E-mail</span>
                  <input
                    type="text"
                    required
                    placeholder="(87) 9 0000-0000 ou seu e-mail"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                </label>

                <label className="field-group">
                  <span>Como podemos caminhar juntos?</span>
                  <textarea
                    rows={3}
                    placeholder="Conte brevemente se busca acolhimento, orientações ou parceria profissional..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="primary-pill full-width-btn">
                  <span>Registrar interesse na Associação</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            ) : (
              <div className="join-success">
                <div className="success-circle">
                  <Check size={22} />
                </div>
                <h3 className="font-editorial">Recebemos seu registro com carinho, {name}!</h3>
                <p>
                  Seu pré-cadastro como{' '}
                  <strong>
                    {interestType === 'associado'
                      ? 'Associado(a)'
                      : interestType === 'profissional'
                        ? 'Profissional Parceiro(a)'
                        : 'Familiar / Apoiador(a)'}
                  </strong>{' '}
                  foi salvo localmente nesta demonstração para apresentação à diretoria em Arcoverde ({contact}).
                </p>
                <button
                  type="button"
                  className="glass-pill secondary-pill"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setMessage('');
                  }}
                >
                  Enviar outro contato
                </button>
              </div>
            )}

            <a
              href={DEVELOPER_CREDIT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="menu-drawer-dev"
            >
              <span>
                Site desenvolvido por <strong>{DEVELOPER_CREDIT.name}</strong>
              </span>
              <ExternalLink size={13} />
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
