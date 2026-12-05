// Genera assets/stats.svg con datos reales de GitHub.
// Uso: GITHUB_TOKEN=... node scripts/stats.js
// En GitHub lo corre la Action .github/workflows/stats.yml todos los dias.
import { writeFileSync, mkdirSync } from 'node:fs';
import { C, svg, esc } from './tokens.js';
import { A, defs, backdrop, glass, txt, heading } from './aurora.js';
import { USER } from './data.js';

const QUERY = `query($login: String!) {
  user(login: $login) {
    createdAt
    followers { totalCount }
    contributionsCollection { contributionCalendar { totalContributions } }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
      totalCount
      nodes { languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
        edges { size node { name color } } } }
    }
  }
}`;

async function fetchData() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('Falta la variable GITHUB_TOKEN');
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login: USER } }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data.user;
}

// Suma los bytes de cada lenguaje en todos los repos y saca porcentajes.
function topLanguages(user, n = 5) {
  const total = {};
  for (const repo of user.repositories.nodes) {
    for (const e of repo.languages.edges) {
      const k = e.node.name === 'Jupyter Notebook' ? 'Python' : e.node.name;
      total[k] = total[k] || { size: 0, color: k === 'Python' ? '#3572A5' : (e.node.color || C.soft) };
      total[k].size += e.size;
    }
  }
  const sum = Object.values(total).reduce((a, b) => a + b.size, 0) || 1;
  return Object.entries(total)
    .sort((a, b) => b[1].size - a[1].size).slice(0, n)
    .map(([name, v]) => ({ name, color: v.color, pct: (v.size / sum) * 100 }));
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// Estilo aurora: 4 numeros grandes y un grafico circular de lenguajes.
function render(user) {
  const W = 840, H = 330;
  const since = new Date(user.createdAt);
  const hoy = new Date();
  const metrics = [
    [user.contributionsCollection.contributionCalendar.totalContributions, 'Contribuciones', 'en el último año'],
    [user.repositories.totalCount, 'Repositorios', 'públicos'],
    [user.followers.totalCount, 'Seguidores', 'en GitHub'],
    [`${MESES[since.getMonth()]} ${since.getFullYear()}`, 'En GitHub', 'desde'],
  ];
  const mw = 214, mh = 104;
  const tiles = metrics.map(([v, k, sub], i) => {
    const x = 24 + (i % 2) * (mw + 14);
    const y = 86 + Math.floor(i / 2) * (mh + 14);
    return `${glass(x, y, mw, mh, 16)}
${txt(x + 20, y + 46, String(v), 30, "url(#grad)", 'font-weight="800"')}
${txt(x + 20, y + 70, k, 13.5, A.text, 'font-weight="600"')}
${txt(x + 20, y + 89, sub, 12, A.muted)}`;
  }).join('\n');
  // Grafico circular hecho con trazos de un circulo.
  const langs = topLanguages(user, 4);
  const colors = [A.teal, A.blue, A.violet, A.pink];
  const cx = 560, cy = 196, r = 62, len = 2 * Math.PI * r;
  let acc = 0;
  const arcs = langs.map((l, i) => {
    const seg = (len * l.pct) / 100;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="18" stroke-dasharray="${Math.max(seg - 3, 1).toFixed(1)} ${len.toFixed(1)}" stroke-dashoffset="${(-acc).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    acc += seg;
    return el;
  }).join('\n');
  const legend = langs.map((l, i) => {
    const y = 150 + i * 30;
    return `<circle cx="660" cy="${y - 4}" r="5" fill="${colors[i]}"/>
${txt(674, y, l.name, 13.5, A.text)}
${txt(800, y, `${l.pct.toFixed(1)}%`, 13, A.muted, 'text-anchor="end"')}`;
  }).join('\n');
  const fecha = `${hoy.getDate()} ${MESES[hoy.getMonth()]} ${hoy.getFullYear()}`;
  const body = `${defs()}
${backdrop(W, H, [[700, 40, 130, A.violet, 'drift1'], [120, 320, 120, A.teal, 'drift2']])}
${heading(28, 50, 'Actividad en GitHub', `actualizado ${fecha}`)}
${tiles}
${glass(494, 86, 322, 222, 16)}
${txt(514, 114, 'Lenguajes más usados', 13.5, A.text, 'font-weight="600"')}
${arcs}
${txt(cx, cy + 6, langs[0] ? `${langs[0].pct.toFixed(0)}%` : '', 20, A.text, 'text-anchor="middle" font-weight="800"')}
${txt(cx, cy + 24, langs[0] ? langs[0].name : '', 11, A.muted, 'text-anchor="middle"')}
${legend}`;
  return svg(W, H, body, 'Actividad en GitHub');
}

const user = await fetchData();
mkdirSync('assets', { recursive: true });
writeFileSync('assets/stats.svg', render(user));
console.log('assets/stats.svg actualizado');
