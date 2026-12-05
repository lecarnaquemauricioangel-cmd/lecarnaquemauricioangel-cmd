// Imagenes grandes del perfil en estilo aurora:
// portada, mi camino (linea de tiempo), tecnologias y cierre.
import { svg, esc } from './tokens.js';
import { A, defs, backdrop, glass, txt, pill, pillRow, heading } from './aurora.js';
import { PERFIL, STACK, CAMINO, USER } from './data.js';

const W = 840;

// Dibujo de la derecha de la portada: anillos que giran alrededor de tus iniciales.
function orbit(cx, cy) {
  const dots = (r, n, color, cls) => `<g class="${cls}">
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-dasharray="3 6"/>
${Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="5" fill="${color}"/>`;
  }).join('')}</g>`;
  const labels = [['Web', -118, -50], ['IA', 104, -64], ['Datos', 88, 92]].map(([l, dx, dy]) =>
    pill(cx + dx - 26, cy + dy - 13, l, { size: 11, color: A.text }).el).join('\n');
  return `${dots(110, 3, A.teal, 'spin')}
${dots(76, 2, A.violet, 'spinr')}
<circle cx="${cx}" cy="${cy}" r="46" fill="url(#grad)" opacity=".25" filter="url(#glow)"/>
<circle cx="${cx}" cy="${cy}" r="44" fill="${A.bg}" stroke="url(#grad)" stroke-width="2"/>
${txt(cx, cy + 11, 'AL', 30, 'url(#grad)', 'text-anchor="middle" font-weight="800"')}
${labels}`;
}

export function hero() {
  const h = 330;
  const [nombre, ...resto] = PERFIL.nombre.split(' ');
  const top = pill(40, 44, `●  ${PERFIL.estado}`, { size: 12, color: A.teal });
  const chips = pillRow(40, 248, ['Next.js', 'React', 'TypeScript', 'Python', 'Oracle'], 460, { size: 12 });
  const body = `${defs()}
${backdrop(W, h, [[720, 60, 150, A.teal, 'drift1'], [820, 300, 140, A.blue, 'drift2'], [430, 360, 130, A.violet, 'drift1']])}
<g class="up">${top.el}</g>
${txt(40, 128, 'Hola, soy', 20, A.soft, 'class="s up" style="animation-delay:.15s"')}
<text x="38" y="184" class="s up" style="animation-delay:.3s" font-size="54" font-weight="800" letter-spacing="-1.5"><tspan fill="${A.text}">${esc(nombre)} </tspan><tspan fill="url(#grad)">${esc(resto.join(' '))}</tspan></text>
${txt(40, 222, PERFIL.rol.replace(/\s+·\s+/, '  ·  '), 17, A.soft, 'class="s up" style="animation-delay:.45s"')}
<g class="up" style="animation-delay:.6s">${chips.el}</g>
${orbit(690, 170)}`;
  return svg(W, h, body, `${PERFIL.nombre} — ${PERFIL.rol}`);
}

// "Mi camino": linea de tiempo horizontal con 4 etapas.
export function about() {
  const h = 300;
  const n = CAMINO.length;
  const gap = 14;
  const cw = (W - 48 - gap * (n - 1)) / n;
  const lineY = 98;
  const nodes = CAMINO.map((c, i) => {
    const x = 24 + i * (cw + gap);
    const cx = x + cw / 2;
    const ring = c.actual
      ? `<circle cx="${cx}" cy="${lineY}" r="15" fill="none" stroke="${A.teal}" class="pulse"/>` : '';
    const dot = `<circle cx="${cx}" cy="${lineY}" r="8" fill="${c.actual ? A.teal : A.bg}" stroke="url(#grad)" stroke-width="2.5"/>`;
    const lines = c.lineas.map((l, j) => txt(x + 20, 214 + j * 21, l, 13.5, A.soft)).join('\n');
    return `${ring}${dot}
<g class="up" style="animation-delay:${i * 0.15}s">
${glass(x, 130, cw, 140, 16, c.actual)}
${txt(x + 20, 160, c.etapa.toUpperCase(), 11, c.actual ? A.teal : A.muted, 'letter-spacing="1.2" font-weight="600"')}
${txt(x + 20, 190, c.titulo, 20, A.text, 'font-weight="700"')}
${lines}
</g>`;
  }).join('\n');
  const body = `${defs()}
${backdrop(W, h, [[80, 280, 120, A.violet, 'drift2'], [760, 20, 120, A.teal, 'drift1']])}
${heading(28, 50, 'Mi camino', PERFIL.lugar)}
<line x1="${24 + cw / 2}" y1="${lineY}" x2="${W - 24 - cw / 2}" y2="${lineY}" stroke="url(#grad)" stroke-width="2" stroke-opacity=".7"/>
${nodes}`;
  return svg(W, h, body, 'Mi camino — formación, proyectos y experiencia');
}

// Tecnologias: una fila por grupo dentro de un panel de vidrio.
export function stack() {
  const colors = [A.teal, A.blue, A.violet, A.pink, A.teal];
  let y = 92;
  const rows = STACK.map((g, i) => {
    const row = pillRow(220, y, g.items, W - 270, { size: 12.5, color: A.text });
    const mid = y + 15;
    const el = `<circle cx="56" cy="${mid}" r="5" fill="${colors[i]}"/>
<circle cx="56" cy="${mid}" r="11" fill="${colors[i]}" opacity=".18"/>
${txt(76, mid + 5, g.grupo, 15, A.text, 'font-weight="600"')}
${row.el}`;
    const sep = i < STACK.length - 1
      ? `<line x1="40" y1="${row.bottom + 12}" x2="${W - 40}" y2="${row.bottom + 12}" stroke="#ffffff" stroke-opacity=".06"/>` : '';
    y = row.bottom + 24;
    return el + sep;
  }).join('\n');
  const h = y + 20;
  const total = STACK.reduce((s, g) => s + g.items.length, 0);
  const body = `${defs()}
${backdrop(W, h, [[800, h - 40, 130, A.blue, 'drift1'], [40, 60, 110, A.teal, 'drift2']])}
${heading(28, 50, 'Tecnologías', `${total} herramientas que uso`)}
${glass(24, 74, W - 48, h - 94, 18)}
${rows}`;
  return svg(W, h, body, 'Tecnologías que uso');
}

export function footer() {
  const h = 170;
  const body = `${defs()}
${backdrop(W, h, [[200, 190, 140, A.teal, 'drift1'], [640, 190, 140, A.violet, 'drift2']])}
${txt(W / 2, 74, '¿Construimos algo juntos?', 28, 'url(#grad)', 'text-anchor="middle" font-weight="800"')}
${txt(W / 2, 106, 'Abierto a colaborar en frontend, visión computacional y proyectos con IA.', 15, A.soft, 'text-anchor="middle"')}
${txt(W / 2, 138, `${PERFIL.nombre}  ·  @${USER}`, 12, A.muted, 'text-anchor="middle"')}`;
  return svg(W, h, body, 'Gracias por visitar mi perfil');
}
