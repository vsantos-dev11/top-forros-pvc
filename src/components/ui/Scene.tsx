import { useMemo, type CSSProperties } from 'react';
import { scene, type SceneOpts } from '../../lib/scene';

interface Props {
  opts: SceneOpts;
  w: number;
  h: number;
  alt: string;
  /** Caminho de uma foto real (ex.: '/projetos/sala.jpg'). Se informado, substitui a ilustração. */
  foto?: string;
  className?: string;
  style?: CSSProperties;
}

/** Mostra uma foto real ou, na falta dela, a ilustração gerada do ambiente. */
export function Scene({ opts, w, h, alt, foto, className = 'ph', style }: Props) {
  const svg = useMemo(() => (foto ? '' : scene(opts, w, h, alt)), [opts, w, h, alt, foto]);
  if (foto) {
    return (
      <div className={className} style={style}>
        <img src={foto} alt={alt} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    );
  }
  return <div className={className} style={style} dangerouslySetInnerHTML={{ __html: svg }} />;
}
