// Genera todas las imagenes de assets/ y el README.md del perfil.
// Uso: node scripts/build.js
import { writeFileSync, mkdirSync } from 'node:fs';
import { hero, about, stack, footer } from './sections.js';
import { projectCard, projectsMarkdown } from './projects.js';
import { PROYECTOS, USER } from './data.js';

mkdirSync('assets', { recursive: true });
writeFileSync('assets/hero.svg', hero());
writeFileSync('assets/about.svg', about());
writeFileSync('assets/stack.svg', stack());
writeFileSync('assets/footer.svg', footer());
PROYECTOS.forEach((p, i) => writeFileSync(`assets/project-${p.id}.svg`, projectCard(p, i)));

const typing = 'https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=18&pause=1200'
  + '&color=5EF0D2&center=true&vCenter=true&width=760&lines='
  + ['Frontend con Next.js, React y TypeScript', 'Visión computacional y Machine Learning con Python',
    'Bases de datos con Oracle, SQL y Java', 'Camino a full stack con NestJS']
    .map(encodeURIComponent).join(';');

const badge = (label, color, logo, href) =>
  `<a href="${href}"><img src="https://img.shields.io/badge/${label}-${color}?style=flat-square&logo=${logo}&logoColor=white" alt="${label}" /></a>`;

const readme = `<div align="center">
  <img src="./assets/hero.svg" width="100%" alt="Angel Lecarnaque — Desarrollador Frontend e Ingeniería de Software con IA" />
  <img src="${typing}" alt="Lo que hago" />
  <p>
    ${badge('Correo', 'D14836', 'gmail', 'mailto:lecarnaquemauricioangel@gmail.com')}
    ${badge('LinkedIn', '0A66C2', 'linkedin', 'https://www.linkedin.com/in/angel-lecarnaque-53483044b')}
    <img src="https://komarev.com/ghpvc/?username=${USER}&style=flat-square&color=0b2f3a&label=visitas" alt="Visitas" />
  </p>
  <img src="./assets/about.svg" width="100%" alt="Sobre mí" />
  <img src="./assets/stack.svg" width="100%" alt="Tecnologías que uso" />
</div>

<h3>Proyectos destacados</h3>

${projectsMarkdown(PROYECTOS)}

<div align="center">
  <img src="./assets/stats.svg" width="100%" alt="Estadísticas de GitHub" />
  <img src="https://raw.githubusercontent.com/${USER}/${USER}/output/snake-dark.svg" width="100%" alt="Serpiente comiéndose mis contribuciones" />
  <img src="./assets/footer.svg" width="100%" alt="Gracias por visitar mi perfil" />
</div>
`;
writeFileSync('README.md', readme);
console.log('Listo: assets/ y README.md generados');
