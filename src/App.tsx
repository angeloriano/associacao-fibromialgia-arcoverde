import { useCallback, useEffect, useRef, useState } from 'react';
import { ROOM_CHAPTERS, type RoomId } from './data/associationData';
import { SanctuaryScene } from './webgl/SanctuaryScene';
import { Preloader } from './components/Preloader';
import { NavigationChrome } from './components/NavigationChrome';
import { RoomOverlay } from './components/RoomOverlay';
import { OfficialCardModal } from './components/OfficialCardModal';
import { ambientSound } from './audio/AmbientSound';
import './styles/sanctuary.css';

export function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId>('inicio');
  const [loadProgress, setLoadProgress] = useState<number>(12);
  const [sceneReady, setSceneReady] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [modalCard, setModalCard] = useState<{ url: string; title: string } | null>(null);

  const wheelLockRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  const handleToggleSound = useCallback(() => {
    const next = ambientSound.toggle();
    setSoundOn(next);
  }, []);

  // Keyboard navigation (ArrowUp/ArrowDown/Left/Right & Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalCard(null);
        setMenuOpen(false);
        return;
      }
      if (modalCard || menuOpen) return;

      const idx = ROOM_CHAPTERS.findIndex((c) => c.id === activeRoom);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        const next = (idx + 1) % ROOM_CHAPTERS.length;
        setActiveRoom(ROOM_CHAPTERS[next].id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        const prev = (idx - 1 + ROOM_CHAPTERS.length) % ROOM_CHAPTERS.length;
        setActiveRoom(ROOM_CHAPTERS[prev].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoom, modalCard, menuOpen]);

  // Smooth wheel step navigation between 3D rooms (when not scrolling inside an inner panel)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (modalCard || menuOpen) return;

      const target = e.target as HTMLElement | null;
      const scrollContainer = target?.closest('.panel-scroll') as HTMLElement | null;
      if (scrollContainer && scrollContainer.scrollHeight > scrollContainer.clientHeight + 4) {
        const atTop = scrollContainer.scrollTop <= 2;
        const atBottom =
          scrollContainer.scrollTop + scrollContainer.clientHeight >=
          scrollContainer.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      const now = Date.now();
      if (now - wheelLockRef.current < 850) return;
      if (Math.abs(e.deltaY) < 28) return;

      wheelLockRef.current = now;
      const idx = ROOM_CHAPTERS.findIndex((c) => c.id === activeRoom);
      if (e.deltaY > 0 && idx < ROOM_CHAPTERS.length - 1) {
        setActiveRoom(ROOM_CHAPTERS[idx + 1].id);
      } else if (e.deltaY < 0 && idx > 0) {
        setActiveRoom(ROOM_CHAPTERS[idx - 1].id);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeRoom, modalCard, menuOpen]);

  // Horizontal touch swipe navigation between rooms on mobile
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (modalCard || menuOpen || e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      const ignore = Boolean(
        target?.closest('input, textarea, select, .mobile-chapter-rail')
      );
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        ignore,
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || start.ignore || modalCard || menuOpen || e.changedTouches.length === 0) return;

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;

      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.55) {
        const idx = ROOM_CHAPTERS.findIndex((c) => c.id === activeRoom);
        if (dx < 0 && idx < ROOM_CHAPTERS.length - 1) {
          setActiveRoom(ROOM_CHAPTERS[idx + 1].id);
        } else if (dx > 0 && idx > 0) {
          setActiveRoom(ROOM_CHAPTERS[idx - 1].id);
        }
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeRoom, modalCard, menuOpen]);

  return (
    <div className="sanctuary-app">
      <SanctuaryScene
        activeRoom={activeRoom}
        onLoadProgress={setLoadProgress}
        onReady={() => setSceneReady(true)}
      />

      <Preloader progress={loadProgress} ready={sceneReady} />

      <NavigationChrome
        activeRoom={activeRoom}
        onSelectRoom={setActiveRoom}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />

      <RoomOverlay
        activeRoom={activeRoom}
        onSelectRoom={setActiveRoom}
        onOpenOfficialCard={(url, title) => setModalCard({ url, title })}
      />

      <OfficialCardModal
        imageUrl={modalCard?.url ?? null}
        title={modalCard?.title ?? ''}
        onClose={() => setModalCard(null)}
      />
    </div>
  );
}

export default App;
