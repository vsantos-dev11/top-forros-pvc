import { useEffect, useRef, type CSSProperties } from 'react';
import { Scene } from '../ui/Scene';
import { PORT, SERV } from '../../data/content';

const label = (id: string) => SERV.find((s) => s.id === id)?.t ?? id;

interface GaleriaProps {
  onOpen: (index: number) => void;
}

export function Projetos({ onOpen }: GaleriaProps) {
  return (
    <section className="band" id="projetos" aria-labelledby="pt-t">
      <div className="wrap">
        <div className="top rv">
          <div>
            <h2 id="pt-t">Projetos realizados</h2>
            <p className="hint">Toque em uma foto para ampliar.</p>
          </div>
        </div>
        <div className="gal">
          {PORT.map((p, i) => (
            <button key={p.t} className="gi rv" type="button" aria-label={`Ampliar: ${p.t}`} onClick={() => onOpen(i)}>
              <Scene opts={p.s} w={1200} h={900} alt={p.t} foto={p.foto} />
              <b>{p.t}</b>
              <span>{label(p.cat)}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface LightboxProps {
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ index, onClose, onChange }: LightboxProps) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);
  const touchX = useRef(0);

  const step = (d: number) => {
    if (index === null) return;
    onChange((index + d + PORT.length) % PORT.length);
  };

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const p = index !== null ? PORT[index] : null;

  return (
    <div
      className={`lb${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Projeto ampliado"
      aria-hidden={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }}
    >
      <button className="lbx" ref={closeRef} onClick={onClose}>
        Fechar ✕
      </button>
      <button className="lbp" aria-label="Projeto anterior" onClick={() => step(-1)}>
        ←
      </button>
      <figure>
        {p && (
          <>
            <Scene className="ph lbi" style={{ '--ar': 4 / 3 } as CSSProperties} opts={p.s} w={1600} h={1200} alt={p.t} foto={p.foto} />
            <figcaption>
              <b>{p.t}</b>
              <span>{label(p.cat)}</span>
            </figcaption>
          </>
        )}
      </figure>
      <button className="lbn" aria-label="Próximo projeto" onClick={() => step(1)}>
        →
      </button>
    </div>
  );
}
