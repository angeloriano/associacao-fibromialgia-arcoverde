import { X } from 'lucide-react';

interface OfficialCardModalProps {
  imageUrl: string | null;
  title: string;
  onClose: () => void;
}

export function OfficialCardModal({ imageUrl, title, onClose }: OfficialCardModalProps) {
  if (!imageUrl) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="modal-eyebrow">Material Oficial da Associação</span>
            <h3 className="modal-title font-editorial">{title}</h3>
          </div>
          <button type="button" className="icon-pill glass-pill" onClick={onClose} aria-label="Fechar">
            <X size={16} />
          </button>
        </div>
        <div className="modal-image-wrap">
          <img src={imageUrl} alt={title} className="modal-image" />
        </div>
      </div>
    </div>
  );
}
