/** Definição do símbolo da logo (telhado prateado sobre magenta). Renderizar uma vez no App. */
export function LogoDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="slv" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f1f1" />
          <stop offset=".5" stopColor="#c8c6c7" />
          <stop offset="1" stopColor="#9e999a" />
        </linearGradient>
        <symbol id="mk" viewBox="0 0 1000 1000">
          <rect width="1000" height="1000" fill="#810040" />
          <g transform="translate(-40 160)">
            <polygon points="90,447 545,193 990,490 780,415 780,495 650,495 650,348 528,292" fill="url(#slv)" />
            <rect x="340" y="397" width="108" height="38" fill="url(#slv)" />
            <rect x="487" y="397" width="110" height="38" fill="url(#slv)" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Top Forros PVC — início">
      <svg width="44" height="44" viewBox="0 0 1000 1000" aria-hidden="true">
        <use href="#mk" />
      </svg>
      <span>
        <b>TOP FORROS PVC</b>
      </span>
    </a>
  );
}
