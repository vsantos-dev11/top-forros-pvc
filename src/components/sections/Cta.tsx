import { forwardRef } from 'react';
import { CONFIG, waLink } from '../../data/config';

/** Linhas de fundo: motivo de forro em perspectiva. */
function Linhas() {
  const v = Array.from({ length: 25 }, (_, i) => i * 25);
  const h = [0, 40, 80, 112, 140];
  return (
    <svg className="ln" viewBox="0 0 600 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      {v.map((x) => (
        <line key={`v${x}`} x1={x} y1={0} x2={300 + (x - 300) * 0.35} y2={140} stroke="#fff" />
      ))}
      {h.map((y) => {
        const q = 1 - (y / 140) * 0.65;
        return <line key={`h${y}`} x1={300 - 300 * q} y1={y} x2={300 + 300 * q} y2={y} stroke="#fff" />;
      })}
    </svg>
  );
}

export const Cta = forwardRef<HTMLElement>(function Cta(_, ref) {
  return (
    <section className="band cta" id="contato" aria-labelledby="cta-t" ref={ref}>
      <Linhas />
      <div className="wrap rv">
        <div>
          <h2 id="cta-t">Seu próximo projeto começa aqui.</h2>
          <p>Entre em contato e solicite um orçamento. Vamos encontrar a melhor solução para o seu ambiente.</p>
        </div>
        <div className="cb">
          <a className="btn" href={waLink('Olá! Gostaria de conversar sobre um orçamento.')}>
            Conversar pelo WhatsApp <i>→</i>
          </a>
          <p className="ci">
            {CONFIG.whatsappTexto} · @{CONFIG.instagram}
            <br />
            {CONFIG.regiao}
          </p>
        </div>
      </div>
    </section>
  );
});
