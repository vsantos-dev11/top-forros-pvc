import { useState } from 'react';
import { FAQ } from '../../data/content';
import { waLink } from '../../data/config';

export function Faq() {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <section className="band faq" id="duvidas" aria-labelledby="fq-t">
      <div className="wrap">
        <div className="side rv">
          <h2 id="fq-t">Perguntas frequentes</h2>
          <p>Não encontrou sua dúvida? Fale com a gente, respondemos rápido.</p>
          <a className="btn p" href={waLink('Olá! Tenho uma dúvida sobre forro PVC.')}>
            Tirar dúvida no WhatsApp <i>→</i>
          </a>
        </div>
        <div className="fq rv">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              open={aberta === i}
              onToggle={(e) => {
                const open = (e.currentTarget as HTMLDetailsElement).open;
                if (open) setAberta(i);
                else if (aberta === i) setAberta(null);
              }}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setAberta(aberta === i ? null : i);
                }}
              >
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p className="an">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
