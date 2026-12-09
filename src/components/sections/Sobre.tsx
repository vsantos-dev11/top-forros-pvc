import { PASSOS } from '../../data/content';

export function Sobre() {
  return (
    <section className="band ab" id="sobre" aria-labelledby="ab-t">
      <div className="wrap">
        <div className="rv">
          <h2 id="ab-t">Experiência, dedicação e qualidade em cada detalhe.</h2>
          <p>Acompanhamos cada serviço de perto, da visita à entrega.</p>
        </div>
        <div className="st rv">
          {PASSOS.map((p) => (
            <div key={p.t}>
              <b>{p.t}</b>
              <span>{p.d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
