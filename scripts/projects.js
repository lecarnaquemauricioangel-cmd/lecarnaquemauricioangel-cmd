// Una tarjeta SVG por proyecto en estilo aurora: portada de color arriba
// y datos abajo (410 px de ancho, dos por fila en el README).
import { svg, esc } from './tokens.js';
import { A, defs, txt, pill } from './aurora.js';
import { USER } from './data.js';

const W = 410;
const H = 322;
const COVER = 118;
const PAIRS = [[A.teal, A.blue], [A.violet, A.pink], [A.blue, A.teal], [A.pink, A.violet], [A.teal, A.violet], [A.blue, A.pink]];

// Parte un texto en lineas de como maximo `max` caracteres.
function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) { lines.push(line); line = word; }
    else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

// Dibujo simple en la portada segun el tipo de proyecto.
function art(tipo) {
  const s = 'fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
  const cx = W - 70, cy = COVER / 2;
  const shapes = {
    'Escritorio': `<rect x="${cx - 30}" y="${cy - 22}" width="60" height="40" rx="5" ${s}/><path d="M${cx - 14} ${cy + 30}h28M${cx} ${cy + 18}v12" ${s}/><path d="M${cx - 18} ${cy + 6}l10-10 8 6 14-14" ${s}/>`,
    'Visión': `<path d="M${cx - 34} ${cy}Q${cx} ${cy - 30} ${cx + 34} ${cy}Q${cx} ${cy + 30} ${cx - 34} ${cy}Z" ${s}/><circle cx="${cx}" cy="${cy}" r="10" ${s}/><path d="M${cx - 40} ${cy - 30}h10M${cx - 40} ${cy - 30}v10M${cx + 40} ${cy + 30}h-10M${cx + 40} ${cy + 30}v-10" ${s}/>`,
    'IoT': `<rect x="${cx - 20}" y="${cy - 20}" width="40" height="40" rx="5" ${s}/><path d="M${cx - 8} ${cy - 28}v8M${cx + 8} ${cy - 28}v8M${cx - 8} ${cy + 20}v8M${cx + 8} ${cy + 20}v8M${cx - 28} ${cy - 8}h8M${cx - 28} ${cy + 8}h8M${cx + 20} ${cy - 8}h8M${cx + 20} ${cy + 8}h8" ${s}/>`,
    'Machine Learning': `<path d="M${cx - 34} ${cy + 24}L${cx - 12} ${cy}L${cx + 4} ${cy + 10}L${cx + 32} ${cy - 22}" ${s}/><circle cx="${cx + 32}" cy="${cy - 22}" r="4" fill="#fff"/><path d="M${cx - 38} ${cy - 28}v54h76" fill="none" stroke="#ffffff" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/>`,
  };
  return shapes[tipo] || shapes['Escritorio'];
}

export function projectCard(p, index) {
  const [c1, c2] = PAIRS[index % PAIRS.length];
  const desc = wrap(p.desc, 50).slice(0, 3).map((l, i) => txt(22, 194 + i * 19, l, 13, A.soft)).join('\n');
  let x = 22;
  const tags = p.tags.map((t) => {
    const el = pill(x, 240, t, { size: 11, color: A.text });
    x += el.w + 6;
    return el.el;
  }).join('\n');
  const tipo = pill(18, 16, p.tipo, { size: 10.5, color: '#ffffff', fill: 'rgba(7,11,20,0.35)', stroke: 'rgba(255,255,255,0.25)' });
  const body = `${defs()}
<linearGradient id="cover" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<clipPath id="card"><rect width="${W}" height="${H}" rx="20"/></clipPath>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${A.bg}"/>
<rect width="${W}" height="${COVER}" fill="url(#cover)" opacity=".9"/>
<circle cx="60" cy="${COVER + 10}" r="70" fill="#ffffff" opacity=".08"/>
<circle cx="${W - 40}" cy="-10" r="60" fill="#ffffff" opacity=".1"/>
<rect y="${COVER - 40}" width="${W}" height="40" fill="${A.bg}" opacity=".15"/>
${tipo.el}
${art(p.tipo)}
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="url(#edge)"/>
${txt(22, 152, p.nombre, 21, A.text, 'font-weight="700"')}
${txt(22, 172, p.sub, 12.5, c1, 'font-weight="600"')}
${desc}
${tags}
<line x1="22" y1="284" x2="${W - 22}" y2="284" stroke="#ffffff" stroke-opacity=".08"/>
${txt(22, 307, p.repo, 11.5, A.muted)}
${txt(W - 22, 307, "Ver proyecto →", 12.5, A.text, 'text-anchor="end" font-weight="600"')}`;
  return svg(W, H, body, `Proyecto ${p.nombre} — ${p.sub}`);
}

// Codigo del README para mostrar las tarjetas de dos en dos.
export function projectsMarkdown(list) {
  const rows = [];
  for (let i = 0; i < list.length; i += 2) {
    const cells = list.slice(i, i + 2).map((p) =>
      `<a href="https://github.com/${USER}/${p.repo}"><img src="./assets/project-${p.id}.svg" width="410" alt="${esc(p.nombre)} — ${esc(p.sub)}" /></a>`);
    rows.push(`<p align="center">${cells.join(' ')}</p>`);
  }
  return rows.join('\n');
}
