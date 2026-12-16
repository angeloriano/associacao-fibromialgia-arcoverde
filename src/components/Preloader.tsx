interface PreloaderProps {
  progress: number;
  ready: boolean;
}

export function Preloader({ progress, ready }: PreloaderProps) {
  return (
    <div className={`sanctuary-preloader ${ready ? 'is-hidden' : ''}`} aria-hidden={ready}>
      <div className="preloader-inner">
        <div className="preloader-emblem-wrap">
          <div className="preloader-halo animate-pulse-halo" />
          <img
            src="./images/logo-clean.png"
            alt="Logo da Associação de Fibromialgia de Arcoverde"
            className="preloader-logo"
          />
        </div>
        <p className="preloader-kicker">Associação de Fibromialgia de Arcoverde</p>
        <h2 className="preloader-title font-editorial">
          Preparando o <em>santuário</em>
        </h2>
        <div className="preloader-bar-track">
          <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="preloader-percent">{progress}%</span>
      </div>
    </div>
  );
}
