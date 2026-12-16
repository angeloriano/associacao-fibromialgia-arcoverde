import { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Menu, X, ChevronLeft, ChevronRight, Code2, ExternalLink } from 'lucide-react';
import { DEVELOPER_CREDIT, ROOM_CHAPTERS, type RoomId } from '../data/associationData';

interface NavigationChromeProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
}

export function NavigationChrome({
  activeRoom,
  onSelectRoom,
  soundOn,
  onToggleSound,
  menuOpen,
  onToggleMenu,
}: NavigationChromeProps) {
  const activeIdx = ROOM_CHAPTERS.findIndex((c) => c.id === activeRoom);
  const currentChapter = ROOM_CHAPTERS[activeIdx] || ROOM_CHAPTERS[0];
  const activeRailBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeRailBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeRoom]);

  const goPrev = () => {
    const prevIdx = (activeIdx - 1 + ROOM_CHAPTERS.length) % ROOM_CHAPTERS.length;
    onSelectRoom(ROOM_CHAPTERS[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (activeIdx + 1) % ROOM_CHAPTERS.length;
    onSelectRoom(ROOM_CHAPTERS[nextIdx].id);
  };

  return (
    <>
      {/* Top Floating Editorial Header */}
      <header className="nav-header">
        <button
          type="button"
          className="brand-pill glass-pill"
          onClick={() => onSelectRoom('inicio')}
          aria-label="Voltar ao início"
        >
          <img
            src="./images/logo-clean.png"
            alt="Associação de Fibromialgia de Arcoverde"
            className="brand-avatar"
          />
          <div className="brand-text">
            <span className="brand-name">Fibromialgia Arcoverde</span>
            <span className="brand-sub">Associação · PE</span>
          </div>
        </button>

        {/* Center Desktop Room Pills */}
        <nav className="nav-chapter-strip glass-pill" aria-label="Navegação por ambientes">
          {ROOM_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeRoom;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectRoom(chapter.id)}
                className={`nav-chapter-btn ${isActive ? 'is-active' : ''}`}
              >
                <span className="nav-chapter-idx">{chapter.indexLabel}</span>
                <span>{chapter.navLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="nav-actions">
          <button
            type="button"
            onClick={onToggleSound}
            className="icon-pill glass-pill"
            aria-label={soundOn ? 'Silenciar som ambiente' : 'Ativar som ambiente'}
            title={soundOn ? 'Silenciar ambiente' : 'Som ambiente relaxante'}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hide-mobile">{soundOn ? 'Som ativo' : 'Som'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMenu}
            className="icon-pill glass-pill menu-trigger"
            aria-label="Abrir índice completo"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
            <span className="hide-xs">Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Horizontal Quick-Chapter Rail */}
      <nav className="mobile-chapter-rail" aria-label="Atalhos de seções">
        {ROOM_CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeRoom;
          return (
            <button
              key={chapter.id}
              ref={isActive ? activeRailBtnRef : null}
              type="button"
              onClick={() => onSelectRoom(chapter.id)}
              className={`mobile-rail-pill glass-pill ${isActive ? 'is-active' : ''}`}
            >
              <span>{chapter.navLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Spatial HUD Bar */}
      <footer className="nav-footer">
        <a
          href={DEVELOPER_CREDIT.url}
          target="_blank"
          rel="noopener noreferrer"
          className="dev-credit-pill glass-pill"
          title={`Portfólio de ${DEVELOPER_CREDIT.name}`}
        >
          <Code2 size={13} className="accent-purple-icon" />
          <span>
            Dev: <strong>{DEVELOPER_CREDIT.name}</strong>
          </span>
          <ExternalLink size={12} className="dev-credit-ext" />
        </a>

        <div className="footer-stepper glass-pill">
          <button
            type="button"
            onClick={goPrev}
            className="stepper-arrow"
            aria-label="Ambiente anterior"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="stepper-readout">
            <span className="stepper-index">{currentChapter.indexLabel} / 05</span>
            <span className="stepper-name font-editorial">{currentChapter.navLabel}</span>
          </div>

          <div className="stepper-dots" aria-hidden="true">
            {ROOM_CHAPTERS.map((ch) => (
              <span
                key={ch.id}
                className={`stepper-dot ${ch.id === activeRoom ? 'is-active' : ''}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            className="stepper-arrow"
            aria-label="Próximo ambiente"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </footer>

      {/* Fullscreen Spatial Index Drawer */}
      {menuOpen && (
        <div className="menu-drawer-backdrop" onClick={onToggleMenu}>
          <div className="menu-drawer glass-card" onClick={(e) => e.stopPropagation()}>
            <div className="menu-drawer-head">
              <div className="menu-drawer-brand">
                <img src="./images/logo-clean.png" alt="Logo" className="menu-drawer-logo" />
                <div>
                  <p className="menu-drawer-eyebrow">Mapa do Santuário 3D</p>
                  <h3 className="menu-drawer-title font-editorial">
                    Associação de Fibromialgia de <em>Arcoverde</em>
                  </h3>
                </div>
              </div>
              <button type="button" className="icon-pill glass-pill" onClick={onToggleMenu}>
                <X size={16} />
              </button>
            </div>

            <div className="menu-drawer-list">
              {ROOM_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`menu-drawer-item ${ch.id === activeRoom ? 'is-active' : ''}`}
                  onClick={() => {
                    onSelectRoom(ch.id);
                    onToggleMenu();
                  }}
                >
                  <span className="menu-item-num">{ch.indexLabel}</span>
                  <div className="menu-item-body">
                    <strong className="font-editorial">{ch.navLabel}</strong>
                    <span>{ch.eyebrow}</span>
                  </div>
                  <ChevronRight size={16} className="menu-item-arrow" />
                </button>
              ))}
            </div>

            <a
              href={DEVELOPER_CREDIT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="menu-drawer-dev"
            >
              <Code2 size={14} className="accent-purple-icon" />
              <span>
                Desenvolvido por <strong>{DEVELOPER_CREDIT.name}</strong>
              </span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
