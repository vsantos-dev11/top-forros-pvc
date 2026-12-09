import { DEPOIMENTOS, NOTA_GOOGLE } from '../../data/content';
import { CONFIG } from '../../data/config';
import { Estrelas } from '../ui/Icones';

export function Depoimentos() {
  return (
    <section className="band dep" id="depoimentos" aria-labelledby="dp-t">
      <div className="wrap">
        <div className="top rv">
          <div>
            <h2 id="dp-t">O que dizem nossos clientes</h2>
            <p className="hint">Avaliações reais de quem já fez o forro com a gente.</p>
          </div>
          <div className="gr">
            <b>{NOTA_GOOGLE}</b>
            <div>
              <Estrelas />
              Média no Google
            </div>
          </div>
        </div>
        <div className="dg">
          {DEPOIMENTOS.map((d, i) => (
            <figure key={d.n} className="dc rv" style={{ margin: 0, transitionDelay: `${i * 80}ms` }}>
              <Estrelas />
              <p>“{d.t}”</p>
              <figcaption className="who">
                <span className="av">{d.n[0]}</span>
                <span>
                  <b>{d.n}</b>
                  <small>{d.d}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <a className="btn p" href={CONFIG.googleAvaliacoes}>
          Ver todas as avaliações no Google <i>→</i>
        </a>
      </div>
    </section>
  );
}
