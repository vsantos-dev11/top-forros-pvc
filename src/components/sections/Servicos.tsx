import { Scene } from '../ui/Scene';
import { PORT, SC, SERV } from '../../data/content';

interface Props {
  onOpenProject: (index: number) => void;
}

export function Servicos({ onOpenProject }: Props) {
  const handle = (id: string) => {
    const i = PORT.findIndex((p) => p.cat === id);
    if (i >= 0) onOpenProject(i);
    else document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="band" id="servicos" aria-labelledby="sv-t">
      <div className="wrap">
        <div className="top rv">
          <div>
            <h2 id="sv-t">Nossos serviços</h2>
            <p className="hint">Toque em um serviço para ver um projeto feito.</p>
          </div>
        </div>
        <div className="tiles">
          {SERV.map((x, i) => (
            <button key={x.id} className="tile rv" type="button" style={{ transitionDelay: `${(i % 3) * 80}ms` }} onClick={() => handle(x.id)}>
              <Scene className="ph dim" opts={SC[x.s] ?? SC.reforma} w={900} h={1120} alt={x.t} />
              <div className="tx">
                <h3>{x.t}</h3>
                <p>{x.d}</p>
                <u>Ver projetos →</u>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
