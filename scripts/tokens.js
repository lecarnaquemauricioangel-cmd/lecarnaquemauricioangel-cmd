// Colores y piezas comunes para todas las imagenes SVG del perfil.
// Cambiar el color principal aqui cambia todo el perfil.
export const C = {
  bg: '#0B1220',
  card: '#111A2B',
  cardAlt: '#16223A',
  border: '#22324D',
  text: '#E6EDF3',
  soft: '#A7B4C6',
  muted: '#73839A',
  accent: '#5EF0D2',
  accent2: '#6CB6FF',
  dark: '#06231E',
};

export const SANS = "-apple-system, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
export const MONO = "ui-monospace, 'Cascadia Code', Consolas, 'Liberation Mono', monospace";

// Escapa texto para meterlo dentro del SVG.
export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Ancho aproximado de un texto (para calcular el tamano de las etiquetas).
export const textWidth = (s, size, mono = false) => s.length * size * (mono ? 0.62 : 0.56);

// Envuelve el contenido en un SVG completo con estilos y animaciones basicas.
export function svg(w, h, body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
  .sans { font-family: ${SANS}; }
  .mono { font-family: ${MONO}; }
  .pulse { animation: pulse 2.4s ease-in-out infinite; }
  .blink { animation: blink 1.1s steps(1) infinite; }
  .rise { animation: rise .8s ease-out both; }
  @keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
  @keyframes blink { 0%,50% { opacity: 1 } 51%,100% { opacity: 0 } }
  @keyframes rise { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
</style>
${body}
</svg>
`;
}

// Etiqueta redondeada con texto (chip). Devuelve { el, w }.
export function chip(x, y, label, opts = {}) {
  const size = opts.size || 12;
  const w = Math.round(textWidth(label, size, true) + 22);
  const h = size + 14;
  const fill = opts.fill || C.cardAlt;
  const color = opts.color || C.soft;
  const stroke = opts.stroke || C.border;
  const el = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}"/>
<text x="${x + w / 2}" y="${y + h / 2 + size * 0.36}" text-anchor="middle" class="mono" font-size="${size}" fill="${color}">${esc(label)}</text>`;
  return { el, w };
}

// Fila de chips que salta de linea cuando no entra en el ancho dado.
export function chipRow(x, y, labels, maxW, opts = {}) {
  let cx = x;
  let cy = y;
  const gap = 8;
  const rowH = (opts.size || 12) + 14 + gap;
  const out = [];
  for (const l of labels) {
    const probe = chip(0, 0, l, opts);
    if (cx + probe.w > x + maxW) { cx = x; cy += rowH; }
    out.push(chip(cx, cy, l, opts).el);
    cx += probe.w + gap;
  }
  return { el: out.join('\n'), bottom: cy + rowH - gap };
}

// Titulo de seccion con numero, al estilo "01 · Sobre mi".
export function sectionTitle(x, y, num, label, right) {
  return `<text x="${x}" y="${y}" class="mono" font-size="13" fill="${C.accent}">${num}</text>
<text x="${x + 30}" y="${y}" class="sans" font-size="16" font-weight="700" fill="${C.text}">${esc(label)}</text>
${right ? `<text x="${right.x}" y="${y}" text-anchor="end" class="mono" font-size="11" fill="${C.muted}">${esc(right.text)}</text>` : ''}`;
}

// Colores de "resaltado de codigo" para el estilo terminal/editor.
export const SYN = { key: '#6CB6FF', str: '#5EF0D2', num: '#F69D50', kw: '#DCBDFB', com: '#636E7B', fn: '#F0D35E' };

// Marco de ventana (barra superior con 3 puntos y un titulo).
export function windowFrame(x, y, w, h, title) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.bg}" stroke="${C.border}"/>
<path d="M${x} ${y + 12}a12 12 0 0 1 12 -12h${w - 24}a12 12 0 0 1 12 12v22h-${w}z" fill="${C.card}"/>
<line x1="${x}" y1="${y + 34}" x2="${x + w}" y2="${y + 34}" stroke="${C.border}"/>
<circle cx="${x + 18}" cy="${y + 17}" r="5" fill="#F47067"/>
<circle cx="${x + 34}" cy="${y + 17}" r="5" fill="#E0B341"/>
<circle cx="${x + 50}" cy="${y + 17}" r="5" fill="#57AB5A"/>
<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" class="mono" font-size="11" fill="${C.muted}">${esc(title)}</text>`;
}

// Linea de comando: "angel@perfil:~$ comando".
export function prompt(x, y, cmd, delay = 0) {
  return `<text x="${x}" y="${y}" class="mono rise" style="animation-delay:${delay}s" font-size="13"><tspan fill="${C.accent}">angel@perfil</tspan><tspan fill="${C.muted}">:</tspan><tspan fill="${C.accent2}">~</tspan><tspan fill="${C.muted}">$ </tspan><tspan fill="${C.text}">${esc(cmd)}</tspan></text>`;
}

// Letras "AL" dibujadas con cuadraditos (pixel art).
const PIX = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
};
export function pixelText(x, y, word, size = 12, gap = 3) {
  const out = [];
  [...word].forEach((ch, li) => {
    PIX[ch].forEach((row, r) => [...row].forEach((p, c) => {
      if (p !== '#') return;
      const px = x + li * (6 * (size + gap)) + c * (size + gap);
      const d = ((r + c + li * 5) % 7) * 0.25;
      out.push(`<rect x="${px}" y="${y + r * (size + gap)}" width="${size}" height="${size}" rx="2" fill="${C.accent}" class="pulse" style="animation-delay:${d}s"/>`);
    }));
  });
  return out.join('\n');
}
