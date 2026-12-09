import { useEffect, useState, type RefObject } from 'react';
import { waLink } from '../../data/config';
import { IconeConversa } from './Icones';

/** Botão flutuante de orçamento; some quando a faixa de contato está na tela. */
export function WhatsAppFloat({ hideWhen }: { hideWhen: RefObject<HTMLElement> }) {
  const [away, setAway] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = hideWhen.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setAway(r.top < window.innerHeight * 0.6 && r.bottom > 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hideWhen]);

  return (
    <a className={`fw${away ? ' away' : ''}`} href={waLink()}>
      <IconeConversa size={22} />
      Orçamento
    </a>
  );
}
