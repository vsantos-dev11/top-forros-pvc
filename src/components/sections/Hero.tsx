import { useEffect, useRef, useState } from 'react';
import { Scene } from '../ui/Scene';
import { HERO_SLIDES, SC } from '../../data/content';
import { waLink } from '../../data/config';
import { prefersReducedMotion } from '../../hooks/useReveal';

const DURACAO = 7000;

export function Hero() {
  const [active, setActive] = useState(-1);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const pendingRef = useRef(false);
  const pausedRef = useRef(false);

  // primeira imagem entra com a transição (luzes acendendo)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setActive(0)));
    return () => cancelAnimationFrame(id);
  }, []);

  const go = (i: number) => {
    setActive((i + HERO_SLIDES.length) % HERO_SLIDES.length);
    setCycle((c) => c + 1);
  };

  useEffect(() => {
    if (active < 0 || prefersReducedMotion()) return;
    const t = setTimeout(() => {
      if (pausedRef.current) pendingRef.current = true;
      else go(active + 1);
    }, DURACAO);
    return () => clearTimeout(t);
  }, [active, cycle]);

  const onEnter = () => {
    pausedRef.current = true;
    setPaused(true);
  };

  const onLeave = () => {
    pausedRef.current = false;
    setPaused(false);
    if (pendingRef.current) {
      pendingRef.current = false;
      go(active + 1);
    }
  };

  return (
    <section
      className={`hero${paused ? ' pause' : ''}`}
      id="inicio"
      aria-label="Apresentação"
      aria-roledescription="carrossel"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div>
        {HERO_SLIDES.map((s, i) => (
          <div key={s.s} className={`sl${i === active ? ' on' : ''}`}>
            <Scene opts={SC[s.s]} w={1600} h={1000} alt={s.t} />
          </div>
        ))}
      </div>
      <div className="hc">
        <div>
          <h1>
            Transformamos ambientes através de acabamentos que <em>fazem a diferença.</em>
          </h1>
          <p>Soluções em forros e acabamentos com qualidade, precisão e compromisso em cada projeto.</p>
          <div className="acts">
            <a className="btn p" href="#projetos">
              Conheça nossos projetos <i>→</i>
            </a>
            <a className="btn o" href={waLink()}>
              Solicite um orçamento
            </a>
          </div>
        </div>
        <div className="dots" role="group" aria-label="Escolher imagem">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={`${s.s}-${i === active ? cycle : 'x'}`}
              type="button"
              className={i === active ? 'on' : undefined}
              aria-label={s.t}
              onClick={() => go(i)}
            >
              <span>{s.t}</span>
              <i />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
