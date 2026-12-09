import { useEffect, useState } from 'react';
import { Logo } from '../ui/Logo';
import { NAV } from '../../data/content';
import { CONFIG, waLink } from '../../data/config';
import { IconeConversa, IconeFacebook, IconeInstagram, IconeTelefone } from '../ui/Icones';

const NAV_TOPO = NAV.filter((n) => !n.soMobile);

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 320);
      lastY = y;
      let c = 0;
      NAV_TOPO.forEach((n, i) => {
        const el = document.querySelector(n.href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) c = i;
      });
      setCurrent(y > 200 ? c : -1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`hd${hidden && !open ? ' hide' : ''}`}>
        <div className="in">
          <Logo />
          <nav className="nav" aria-label="Principal">
            {NAV_TOPO.map((n, i) => (
              <a key={n.href} href={n.href} className={i === current ? 'cur' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn p" href={waLink()}>
            Solicitar orçamento
          </a>
          <button
            className="mb"
            aria-expanded={open}
            aria-controls="mm"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </header>
      <nav className={`mm${open ? ' open' : ''}`} id="mm" aria-label="Menu">
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={close}>
            {n.label}
          </a>
        ))}
        <div className="mf">
          <a className="btn" href={waLink()} onClick={close}>
            <IconeConversa />
            Pedir orçamento pelo WhatsApp
          </a>
          <b>Acompanhe nossos trabalhos</b>
          <div className="so">
            <a href={`https://instagram.com/${CONFIG.instagram}`} aria-label="Instagram">
              <IconeInstagram />
            </a>
            <a href={`https://facebook.com/${CONFIG.facebook}`} aria-label="Facebook">
              <IconeFacebook />
            </a>
            <a href={`tel:${CONFIG.telefone}`} aria-label="Ligar">
              <IconeTelefone />
            </a>
          </div>
          <small>{CONFIG.experiencia}</small>
        </div>
      </nav>
    </>
  );
}
