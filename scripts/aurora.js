// Piezas del estilo "aurora": fondo oscuro con luces de colores difuminadas,
// tarjetas de vidrio y textos con degradado.
import { esc } from './tokens.js';

export const A = {
  bg: '#070B14',
  glass: 'rgba(255,255,255,0.045)',
  glass2: 'rgba(255,255,255,0.08)',
  edge: 'rgba(255,255,255,0.12)',
  text: '#F2F5FA',
  soft: '#AAB4C3',
  muted: '#6F7A8C',
  teal: '#5EF0D2',
  blue: '#4F8CFF',
  violet: '#A97CFF',
  pink: '#FF7AC6',
};

export const SANS = "'Segoe UI', -apple-system, 'Helvetica Neue', Arial, sans-serif";

// Degradados, desenfoque y animaciones que usan todas las imagenes.
export function defs() {
  return `<defs>
  <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${A.teal}"/><stop offset=".5" stop-color="${A.blue}"/><stop offset="1" stop-color="${A.violet}"/>
  </linearGradient>
  <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${A.teal}" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".06"/><stop offset="1" stop-color="${A.violet}" stop-opacity=".45"/>
  </linearGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="55"/></filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
    <path d="M32 0H0V32" fill="none" stroke="#ffffff" stroke-opacity=".035"/>
  </pattern>
</defs>
<style>
  .s { font-family: ${SANS}; }
  .drift1 { animation: d1 14s ease-in-out infinite; }
  .drift2 { animation: d2 18s ease-in-out infinite; }
  .spin { animation: spin 22s linear infinite; transform-origin: center; transform-box: fill-box; }
  .spinr { animation: spin 30s linear infinite reverse; transform-origin: center; transform-box: fill-box; }
  .pulse { animation: pulse 2.4s ease-in-out infinite; }
  .up { animation: up .9s ease-out both; }
  @keyframes d1 { 0%,100% { transform: translate(0,0) } 50% { transform: translate(-40px,25px) } }
  @keyframes d2 { 0%,100% { transform: translate(0,0) } 50% { transform: translate(35px,-20px) } }
  @keyframes spin { to { transform: rotate(360deg) } }
  @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .3 } }
  @keyframes up { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
</style>`;
}

// Fondo: rectangulo oscuro redondeado, cuadricula suave y luces difuminadas.
export function backdrop(w, h, lights = []) {
  const blobs = lights.map(([x, y, r, color, cls]) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity=".5" class="${cls || 'drift1'}"/>`).join('\n');
  return `<clipPath id="frame"><rect width="${w}" height="${h}" rx="22"/></clipPath>
<g clip-path="url(#frame)">
<rect width="${w}" height="${h}" fill="${A.bg}"/>
<g filter="url(#blur)">${blobs}</g>
<rect width="${w}" height="${h}" fill="url(#grid)"/>
</g>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="22" fill="none" stroke="url(#edge)"/>`;
}

// Tarjeta de vidrio.
export function glass(x, y, w, h, r = 16, strong = false) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${strong ? A.glass2 : A.glass}" stroke="url(#edge)"/>`;
}

// Texto simple.
export const txt = (x, y, s, size, color, extra = '') =>
  `<text x="${x}" y="${y}" ${extra.includes('class=') ? '' : 'class="s"'} font-size="${size}" fill="${color}" ${extra}>${esc(s)}</text>`;

// Etiqueta de vidrio con texto. Devuelve { el, w }.
export function pill(x, y, label, opts = {}) {
  const size = opts.size || 12;
  const w = Math.round(label.length * size * 0.56 + 26);
  const h = size + 16;
  return {
    w,
    el: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${opts.fill || A.glass2}" stroke="${opts.stroke || A.edge}"/>
${txt(x + w / 2, y + h / 2 + size * 0.36, label, size, opts.color || A.soft, 'text-anchor="middle"')}`,
  };
}

// Fila de etiquetas que salta de linea si no entran.
export function pillRow(x, y, labels, maxW, opts = {}) {
  const gap = 8;
  const rowH = (opts.size || 12) + 16 + gap;
  let cx = x;
  let cy = y;
  const out = [];
  for (const l of labels) {
    const probe = pill(0, 0, l, opts);
    if (cx + probe.w > x + maxW) { cx = x; cy += rowH; }
    out.push(pill(cx, cy, l, opts).el);
    cx += probe.w + gap;
  }
  return { el: out.join('\n'), bottom: cy + rowH - gap };
}

// Titulo de seccion con una rayita de degradado debajo.
export function heading(x, y, label, sub) {
  return `${txt(x, y, label, 22, A.text, 'font-weight="700"')}
<rect x="${x}" y="${y + 10}" width="42" height="3" rx="1.5" fill="url(#grad)"/>
${sub ? txt(x + label.length * 12 + 14, y, sub, 13, A.muted) : ''}`;
}
