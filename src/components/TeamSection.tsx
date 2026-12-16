import { useState } from 'react';
import { Award, Eye, CheckCircle2 } from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../data/associationData';

interface TeamSectionProps {
  onOpenOfficialCard: (url: string, title: string) => void;
}

export function TeamSection({ onOpenOfficialCard }: TeamSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(TEAM_MEMBERS[0].id);
  const selectedMember: TeamMember =
    TEAM_MEMBERS.find((m) => m.id === selectedId) || TEAM_MEMBERS[0];

  return (
    <div className="team-showcase">
      <div className="team-cards-grid">
        {TEAM_MEMBERS.map((member) => {
          const isSelected = member.id === selectedMember.id;
          return (
            <article
              key={member.id}
              className={`team-card glass-card ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedId(member.id)}
            >
              <div className="team-portrait-column">
                <div className="arch-frame team-portrait-arch">
                  <img
                    src={member.portraitUrl}
                    alt={`${member.name} — ${member.role}`}
                    className="team-portrait-img"
                  />
                  <div className="team-portrait-sheen" />
                </div>
                <span className="team-official-tag">
                  <Award size={12} />
                  {member.role}
                </span>
              </div>

              <div className="team-card-body">
                <span className="team-badge">{member.badge}</span>
                <h3 className="team-name font-editorial">{member.name}</h3>
                <p className="team-specialty">{member.specialty}</p>
                <p className="team-quote">“{member.quote}”</p>

                <ul className="team-focus-list">
                  {member.focusAreas.map((area) => (
                    <li key={area}>
                      <CheckCircle2 size={14} style={{ color: member.accentColor, flexShrink: 0 }} />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <div className="team-card-actions">
                  <button
                    type="button"
                    className="glass-pill action-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenOfficialCard(
                        member.officialCardUrl,
                        `${member.name} — ${member.role}`
                      );
                    }}
                  >
                    <Eye size={14} />
                    <span>Ver card oficial</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="team-future-banner glass-pill">
        <span className="future-dot" />
        <span>
          <strong>Equipe multidisciplinar:</strong> Fisioterapia, Fisioterapia Ortofuncional, Nutrição, Psicologia e Psicanálise em prol dos associados de Arcoverde.
        </span>
      </div>
    </div>
  );
}
