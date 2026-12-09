import { DIFERENCIAIS } from '../../data/content';

export function Diferenciais() {
  return (
    <section className="band dif" aria-labelledby="dif-t">
      <div className="wrap">
        <h2 id="dif-t" className="rv">
          Por que nos escolher
        </h2>
        <div className="dl">
          {DIFERENCIAIS.map((d, i) => (
            <div key={d.t} className="di rv" style={{ transitionDelay: `${i * 80}ms` }}>
              <h3>{d.t}</h3>
              <p>{d.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
