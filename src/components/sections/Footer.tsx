import { Logo } from '../ui/Logo';
import { NAV } from '../../data/content';
import { CONFIG, waLink } from '../../data/config';

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="g">
          <div>
            <Logo />
          </div>
          <div>
            <h3>Navegação</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contato</h3>
            <ul>
              <li>
                <a href={waLink()}>{CONFIG.whatsappTexto}</a>
              </li>
              <li>
                <a href={`tel:${CONFIG.telefone}`}>{CONFIG.telefoneTexto}</a>
              </li>
              <li>{CONFIG.regiao}</li>
            </ul>
          </div>
          <div>
            <h3>Redes sociais</h3>
            <ul>
              <li>
                <a href={`https://instagram.com/${CONFIG.instagram}`}>Instagram</a>
              </li>
              <li>
                <a href={`https://facebook.com/${CONFIG.facebook}`}>Facebook</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="cp">
          © {new Date().getFullYear()} {CONFIG.empresa}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
