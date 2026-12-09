import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Scene } from '../ui/Scene';
import { CLIENTES, MARCAS, NUMS, SC, type Cliente } from '../../data/content';
import { prefersReducedMotion } from '../../hooks/useReveal';

const fmt = (v: number) => Math.round(v).toLocaleString('pt-BR');

function Numeros() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setP(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        let t0: number | null = null;
        const run = (ts: number) => {
          t0 ??= ts;
          const k = Math.min(1, (ts - t0) / 1800);
          setP(1 - (1 - k) ** 3);
          if (k < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="nums" ref={ref}>
      {NUMS.map((x) => (
        <div key={x.t} className="nu rv">
          <strong>
            {x.pre}
            <b style={{ fontWeight: 'inherit' }}>{fmt(x.n * p)}</b>
            {x.suf && <em>{x.suf}</em>}
          </strong>
          <span>{x.t}</span>
          <small>{x.d}</small>
        </div>
      ))}
    </div>
  );
}

function LogoCliente({ c, hidden }: { c: Cliente; hidden?: boolean }) {
  return (
    <div className="lg" aria-hidden={hidden || undefined}>
      {c.logo ? (
        <img src={c.logo} alt={c.n} style={{ height: 40, width: 'auto', filter: 'brightness(0) invert(1)' }} />
      ) : (
        <>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" dangerouslySetInnerHTML={{ __html: MARCAS[c.m] ?? MARCAS.circle }} />
          <span>
            <b style={{ fontWeight: c.w, fontVariationSettings: `'wdth' ${c.x}` }}>{c.n}</b>
            {c.d && <small>{c.d}</small>}
          </span>
        </>
      )}
    </div>
  );
}

function Clientes() {
  return (
    <div className="cl rv">
      <p>Alguns clientes atendidos</p>
      <div className="mq" aria-label="Logos de clientes atendidos">
        <div className="mt">
          {CLIENTES.map((c) => (
            <LogoCliente key={c.n} c={c} />
          ))}
          {CLIENTES.map((c) => (
            <LogoCliente key={`${c.n}-2`} c={c} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}

function AntesDepois() {
  const ref = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);
  const [drag, setDrag] = useState(false);
  const dragRef = useRef(false);

  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const fromEvent = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setX(clamp(((e.clientX - r.left) / r.width) * 100));
  };

  // Obs.: a classe .rv (animação de entrada) fica num wrapper, porque o React
  // reescreve o className do quadro ao arrastar e removeria a classe .in.

  // dica: a divisória se mexe sozinha uma vez quando aparece
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        const keys: [number, number][] = [[50, 0], [28, 600], [72, 1300], [50, 1900]];
        let t0: number | null = null;
        const run = (ts: number) => {
          if (dragRef.current) return;
          t0 ??= ts;
          const el2 = ts - t0;
          let i = 1;
          while (i < keys.length - 1 && el2 > keys[i][1]) i++;
          const [a, ta] = keys[i - 1];
          const [b, tb] = keys[i];
          const p = Math.min(1, Math.max(0, (el2 - ta) / (tb - ta)));
          const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
          setX(a + (b - a) * e);
          if (el2 < 1900) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const stop = () => {
    dragRef.current = false;
    setDrag(false);
  };

  return (
    <div className="rv">
    <div
      ref={ref}
      className={`ba${drag ? ' drag' : ''}`}
      style={{ '--x': `${x}%` } as CSSProperties}
      onPointerDown={(e) => {
        dragRef.current = true;
        setDrag(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        fromEvent(e);
      }}
      onPointerMove={(e) => dragRef.current && fromEvent(e)}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <Scene opts={SC.depois} w={1600} h={900} alt="Depois: forro de PVC branco com iluminação" />
      <Scene className="ph bf" opts={SC.antes} w={1600} h={900} alt="Antes: laje aparente com fiação exposta" />
      <div className="bar">
        <span className="knob" aria-hidden="true">‹ ›</span>
      </div>
      <span className="tg a">Antes</span>
      <span className="tg d">Depois</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(x)}
        aria-label="Comparar antes e depois"
        onChange={(e) => setX(Number(e.target.value))}
      />
    </div>
    </div>
  );
}

export function Comparativo() {
  return (
    <section className="band cmp" aria-labelledby="ba-t">
      <div className="wrap">
        <div className="top rv">
          <div>
            <h2 id="ba-t">Veja a diferença</h2>
            <p className="hint">Números que mostram nosso trabalho. Arraste a divisória abaixo para comparar o antes e o depois.</p>
          </div>
        </div>
        <Numeros />
        <Clientes />
        <AntesDepois />
      </div>
    </section>
  );
}