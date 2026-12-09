/**
 * Gerador das ilustrações de ambientes (SVG em perspectiva de um ponto).
 * Substitua por fotos reais quando tiver: veja o componente <Scene />.
 */
export type Pt = [number, number];

export interface SceneOpts {
  c: 'pvc' | 'sanca' | 'slot' | 'coffer' | 'raw';
  slat?: 'wood' | 'white' | 'mix';
  n?: number; m?: number; cols?: number;
  wall?: string; ceil?: string; sofa?: string; rip?: string;
  floor?: 'wood' | 'stone' | 'dark' | 'cement';
  win?: 'l' | 'r';
  vx?: number; vy?: number; f?: number;
  art?: boolean; wl?: boolean; part?: boolean; shine?: boolean;
  slots?: number[];
  spots?: number[][];
}

const FLOORS: Record<string, string> = { wood: '#b48a62', stone: '#d8d3cb', dark: '#5d5046', cement: '#a39e96' };

export const mix=(h: string,a: number): string=>{const n=parseInt(h.slice(1),16),T=a<0?0:255,p=Math.abs(a),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(T-v)*p));return'#'+((1<<24)|(c[0]<<16)|(c[1]<<8)|c[2]).toString(16).slice(1)};
let uid=0;

export function scene(o: SceneOpts,W: number,H: number,alt=''): string{
  const k='s'+(uid++),vx=W*(o.vx??.5),vy=H*(o.vy??.6),f=o.f??.38,K=1/f-1,s=(t: number)=>1/(1+t*K);
  const D=(x: number,y: number,t: number): Pt=>{const q=s(t);return[vx+(x-vx)*q,vy+(y-vy)*q]};
  const P=(a: Pt[])=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  const pg=(a: Pt[],fill: string,x='')=>`<polygon points="${P(a)}" fill="${fill}" ${x}/>`;
  const ln=(a: Pt,b: Pt,st: string,w: number,op=1)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${st}" stroke-width="${w}" opacity="${op}" stroke-linecap="round"/>`;
  const hz=(x0: number,x1: number,t0: number,t1: number,y: number): Pt[]=>[D(x0,y,t0),D(x1,y,t0),D(x1,y,t1),D(x0,y,t1)];
  const sd=(x: number,y0: number,y1: number,t0: number,t1: number): Pt[]=>[D(x,y0,t0),D(x,y0,t1),D(x,y1,t1),D(x,y1,t0)];
  const fr=(x0: number,x1: number,y0: number,y1: number,t: number): Pt[]=>[D(x0,y0,t),D(x1,y0,t),D(x1,y1,t),D(x0,y1,t)];
  const L=(x: string)=>`<g class="lt">${x}</g>`;
  const raw=o.c==='raw',wall=o.wall||'#ebe6df',ceil=raw?'#a8a49e':(o.ceil||'#f7f5f2'),warm='#ffd197',fl=FLOORS[o.floor||'wood'];
  const blur=`filter="url(#b${k})"`;
  let g=`<defs>
<linearGradient id="c${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(ceil,-.12)}"/><stop offset="1" stop-color="${ceil}"/></linearGradient>
<linearGradient id="l${k}" x1="0" x2="1"><stop offset="0" stop-color="${mix(wall,-.2)}"/><stop offset="1" stop-color="${mix(wall,-.05)}"/></linearGradient>
<linearGradient id="r${k}" x1="1" x2="0"><stop offset="0" stop-color="${mix(wall,-.2)}"/><stop offset="1" stop-color="${mix(wall,-.05)}"/></linearGradient>
<linearGradient id="f${k}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${mix(fl,-.25)}"/><stop offset="1" stop-color="${mix(fl,.06)}"/></linearGradient>
<linearGradient id="h${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a12" stop-opacity=".22"/><stop offset="1" stop-color="#2a1a12" stop-opacity="0"/></linearGradient>
<linearGradient id="w${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9fa"/><stop offset="1" stop-color="#d6e1e6"/></linearGradient>
<radialGradient id="g${k}"><stop offset="0" stop-color="${warm}" stop-opacity=".95"/><stop offset="1" stop-color="${warm}" stop-opacity="0"/></radialGradient>
<radialGradient id="v${k}" cx=".5" cy=".55" r=".78"><stop offset=".55" stop-color="#1a0f0a" stop-opacity="0"/><stop offset="1" stop-color="#1a0f0a" stop-opacity=".3"/></radialGradient>
<filter id="b${k}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${(W*.009).toFixed(1)}"/></filter></defs>`;
  g+=pg(fr(0,W,0,H,1),wall)+pg(sd(0,0,H,0,1),`url(#l${k})`)+pg(sd(W,0,H,0,1),`url(#r${k})`)+pg(hz(0,W,0,1,H),`url(#f${k})`);
  if(o.floor!=='cement'){const n=o.floor==='stone'?7:15;for(let i=1;i<n;i++)g+=ln(D(i*W/n,H,0),D(i*W/n,H,1),mix(fl,-.35),W*.0014,.4);
    if(o.floor==='stone')[.12,.3,.55].forEach(t=>g+=ln(D(0,H,t),D(W,H,t),mix(fl,-.3),W*.0014,.35))}
  else [[.2,.3,.5,.4],[.6,.15,.8,.5]].forEach(([a,b,c,d])=>g+=ln(D(a*W,H,b),D(c*W,H,d),mix(fl,-.3),W*.002,.35));
  if(!raw)g+=L([.25,.75].map(u=>{const c=D(u*W,H*.3,1);return`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${W*.09*f}" ry="${H*.36*f}" fill="url(#g${k})" opacity=".5"/>`}).join(''));
  if(o.rip){const x0=W*.16,x1=W*.84,m=44,st=(x1-x0)/m;g+=pg(fr(x0,x1,0,H,.995),mix(o.rip,-.35));for(let i=0;i<m;i++)g+=pg(fr(x0+i*st,x0+i*st+st*.62,0,H,.993),i%3?o.rip:mix(o.rip,.06))}
  if(o.wl)for(let i=1;i<44;i++){const t=i/44;g+=ln(D(0,0,t),D(0,H,t),mix(wall,-.22),W*.0012,.7)+ln(D(W,0,t),D(W,H,t),mix(wall,-.22),W*.0012,.7)}
  if(o.art)g+=pg(fr(W*.4,W*.6,H*.3,H*.56,.99),mix(wall,.5))+pg(fr(W*.415,W*.585,H*.32,H*.54,.99),mix(wall,-.3));
  if(raw){[[.3,.62],[.66,.35]].forEach(([u,h])=>g+=pg(fr(u*W-W*.05,u*W+W*.05,H*h,H*h+H*.08,.995),mix(wall,-.12),'opacity=".7"'));
    g+=ln(D(W*.7,H*.55,1),D(W*.7,H,1),'#8c867e',W*.004);}
  if(o.win){const x=o.win==='l'?0:W;g+=pg(sd(x,H*.18,H*.86,.22,.7),`url(#w${k})`,`stroke="${mix(wall,-.4)}" stroke-width="${W*.003}"`)+ln(D(x,H*.18,.46),D(x,H*.86,.46),mix(wall,-.4),W*.003);
    g+=pg(o.win==='l'?hz(0,W*.42,.25,.85,H):hz(W*.58,W,.25,.85,H),'#fff',`opacity=".28" ${blur}`)}
  if(o.sofa){const c=o.sofa;g+=pg(hz(W*.25,W*.75,.8,.98,H),'#1a0f0a',`opacity=".18" ${blur}`)+pg(fr(W*.28,W*.72,H*.7,H,.96),mix(c,-.12))+pg([D(W*.28,H*.84,.84),D(W*.72,H*.84,.84),D(W*.72,H*.84,.96),D(W*.28,H*.84,.96)],mix(c,.12))+pg(fr(W*.28,W*.72,H*.84,H,.84),c)}
  g+=pg(hz(0,W,0,1,0),`url(#c${k})`);
  let sp: number[][]|undefined=o.spots;
  if(raw){[.2,.45,.7].forEach(t=>g+=ln(D(0,0,t),D(W,0,t),mix(ceil,-.25),W*.0018,.6));
    [.25,.5,.75].forEach(u=>g+=ln(D(u*W,0,0),D(u*W,0,1),mix(ceil,-.2),W*.0014,.45));
    g+=ln(D(W*.18,H*.03,0),D(W*.18,H*.03,1),'#7b766f',W*.014)+ln(D(W*.18,H*.03,0),D(W*.18,H*.03,1),'#9a958e',W*.005);
    const a=D(W*.5,0,.45),b=D(W*.5,H*.24,.45),r=W*.012*s(.45);
    g+=`<path d="M${a[0]} ${a[1]} Q${a[0]+W*.02} ${(a[1]+b[1])/2} ${b[0]} ${b[1]}" stroke="#3a3632" stroke-width="${W*.0016}" fill="none"/>`;
    g+=`<circle cx="${b[0]}" cy="${b[1]+r}" r="${r*6}" fill="url(#g${k})" opacity=".35"/><circle cx="${b[0]}" cy="${b[1]+r}" r="${r}" fill="#fff6dd"/>`;
    [[.62,.25],[.3,.6]].forEach(([u,t])=>{const p=D(u*W,0,t),q=D(u*W+W*.03,H*.12,t);g+=`<path d="M${p[0]} ${p[1]} q${W*.01} ${(q[1]-p[1])*.6} ${q[0]-p[0]} ${q[1]-p[1]}" stroke="#3a3632" stroke-width="${W*.0014}" fill="none"/>`});sp=[]}
  if(o.c==='pvc'){const m=o.n||26,WD=['#c49b70','#b98e64'],WH=['#f5f3f0','#ebe8e4'];
    for(let i=0;i<m;i++){const a=o.slat==='wood'||(o.slat==='mix'&&i<m/2)?WD:WH,x0=i*W/m;g+=pg(hz(x0,x0+W/m+.5,0,1,0),a[i%2])+ln(D(x0,0,0),D(x0,0,1),mix(a[0],-.3),W*.0012,.55)}
    if(o.slots)o.slots.forEach(u=>{const q=hz(u*W-W*.007,u*W+W*.007,.04,.95,0);g+=pg(q,'#5a4636')+L(pg(q,'#fff6e6',`stroke="${warm}" stroke-width="${W*.02}" ${blur}`)+pg(q,'#fffdf7'))});
    if(o.shine){g+=pg([D(W*.3,0,0),D(W*.5,0,0),D(W*.8,0,1),D(W*.6,0,1)],'#fff',`opacity=".7" ${blur}`);[[.42,.2,1],[.6,.5,.7],[.35,.6,.6],[.7,.25,.8]].forEach(([u,t,z])=>{const p=D(u*W,0,t),r=W*.018*z*s(t)*2.5;g+=`<path d="M${p[0]} ${p[1]-r}Q${p[0]} ${p[1]} ${p[0]+r} ${p[1]}Q${p[0]} ${p[1]} ${p[0]} ${p[1]+r}Q${p[0]} ${p[1]} ${p[0]-r} ${p[1]}Q${p[0]} ${p[1]} ${p[0]} ${p[1]-r}Z" fill="#fff"/>`})}
    sp=sp||[[.5,.25],[.5,.55]]}
  if(o.c==='sanca'){const m=o.m||.13,q=hz(m*W,(1-m)*W,.08,.8,0);
    g+=pg(q,mix(ceil,.5))+L(pg(q,'none',`stroke="${warm}" stroke-width="${W*.028}" opacity=".95" ${blur}`))+pg(q,'none',`stroke="${mix(ceil,-.2)}" stroke-width="${W*.0016}"`);
    sp=sp||[[m/2,.2],[m/2,.5],[m/2,.8],[1-m/2,.2],[1-m/2,.5],[1-m/2,.8]]}
  if(o.c==='slot'){g+=pg(hz(W*.06,W*.94,.03,.96,0),'none',`stroke="${mix(ceil,-.16)}" stroke-width="${W*.0016}"`);
    (o.slots||[.3,.7]).forEach(u=>{const q=hz(u*W-W*.007,u*W+W*.007,.04,.95,0);g+=pg(q,mix(ceil,-.1))+L(pg(q,'#fff6e6',`stroke="${warm}" stroke-width="${W*.02}" ${blur}`)+pg(q,'#fffdf7'))});sp=sp||[]}
  if(o.c==='coffer'){const c=o.cols||3,x0=W*.06,cw=(W*.88)/c,r=3,t0=.03,th=.9/r;sp=sp||[];
    for(let i=0;i<c;i++)for(let j=0;j<r;j++){const a=x0+i*cw,e=cw*.13,ta=t0+j*th,q=hz(a+e,a+cw-e,ta+th*.13,ta+th*.87,0);
      g+=pg(q,mix(ceil,.4))+L(pg(q,'none',`stroke="${warm}" stroke-width="${W*.012}" opacity=".8" ${blur}`))+pg(q,'none',`stroke="${mix(ceil,-.22)}" stroke-width="${W*.0015}"`);
      sp.push([(a+cw/2)/W,ta+th/2])}}
  if(o.part){const t=.45,c='#f3f1ee',pc=(a: number,b: number,y0: number,y1: number)=>{let r=pg(fr(a,b,y0,y1,t),c);for(let x=a+W/48;x<b;x+=W/48)r+=ln(D(x,y0,t),D(x,y1,t),'#cfcac3',W*.0012,.8);return r};
    g+=pg(sd(W*.64,0,H,t,t+.025),'#d6d1ca')+pc(0,W*.22,0,H)+pc(W*.38,W*.64,0,H)+pc(W*.22,W*.38,0,H*.28)+ln(D(0,H*.995,t),D(W*.64,H*.995,t),'#bdb7af',W*.004)}
  g+=pg(hz(0,W,0,1,0),`url(#h${k})`);
  (sp||[]).forEach(([u,t])=>{const p=D(u*W,0,t),r=W*.011*s(t);g+=`<ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r*.42).toFixed(1)}" fill="#e9e4dc"/>`+L(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(r*7).toFixed(1)}" fill="url(#g${k})" opacity=".5"/><ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r*.42).toFixed(1)}" fill="#fffaf0"/>`)});
  g+=`<rect width="${W}" height="${H}" fill="url(#v${k})"/><rect class="dk" width="${W}" height="${H}" fill="#140b07"/>`;
  return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}">${g}</svg>`;
}
