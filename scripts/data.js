// Todos los datos del perfil en un solo lugar.
// Para actualizar el perfil, cambia este archivo y vuelve a correr: node scripts/build.js
export const USER = 'lecarnaquemauricioangel-cmd';

export const PERFIL = {
  nombre: 'Angel Lecarnaque',
  rol: 'Desarrollador Frontend  ·  Ingeniería de Software con IA',
  stack: 'Next.js  ·  React  ·  TypeScript  ·  Python  ·  Oracle',
  lema: 'construyendo interfaces que ven, miden y deciden',
  lugar: 'Talara, Piura – Perú',
  estado: 'Practicante Frontend en Sublitex',
};

export const SOBRE_MI = [
  { titulo: 'Formación', tag: 'SENATI',
    lineas: ['Ingeniería de Software con IA,', 'semestre IV. Base sólida en web,', 'bases de datos y Machine Learning.'] },
  { titulo: 'Experiencia', tag: 'Ago 2026 – hoy',
    lineas: ['Practicante Frontend en Sublitex.', 'Módulo de Cursos y asistencia,', 'en un equipo de 10 desarrolladores.'] },
  { titulo: 'IA y visión', tag: 'Python',
    lineas: ['Visión computacional en el navegador', 'y en Python: MediaPipe, OpenCV', 'y detección con YOLOv8.'] },
  { titulo: 'Ahora aprendiendo', tag: 'Backend',
    lineas: ['NestJS y APIs REST para asumir', 'el rol de backend y llegar a ser', 'desarrollador full stack.'] },
];

export const STACK = [
  { grupo: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML', 'CSS'] },
  { grupo: 'Frontend', items: ['React 19', 'Next.js', 'Tailwind CSS', 'Vite', 'Recharts'] },
  { grupo: 'IA y visión', items: ['OpenCV', 'scikit-learn', 'PyTorch', 'MediaPipe', 'YOLOv8', 'Pandas'] },
  { grupo: 'Datos y backend', items: ['Oracle 21c', 'Firebase', 'JDBC', 'Flask', 'NestJS'] },
  { grupo: 'Herramientas', items: ['Git', 'GitHub', 'Vercel', 'Docker', 'VS Code', 'NetBeans', 'Arduino', 'Data Modeler'] },
];

export const PROYECTOS = [
  { id: 'ferreteria', repo: 'ferreteria-el-constructor', tipo: 'Escritorio',
    nombre: 'Ferretería El Constructor', sub: 'Ventas e inventario',
    desc: 'Ventas con carrito que descuentan stock en una sola transacción, CRUD de productos, panel de indicadores y reportes SQL.',
    tags: ['Java', 'Oracle 21c', 'JDBC', 'Swing'] },
  { id: 'streamflix', repo: 'streamflix-admin', tipo: 'Escritorio',
    nombre: 'StreamFlix Admin', sub: 'Gestión de streaming',
    desc: 'Administración con roles, panel de control, reportes PDF y recomendaciones por filtrado colaborativo.',
    tags: ['Java', 'Oracle 21c', 'JasperReports', 'Maven'] },
  { id: 'flotavision', repo: 'flotavision-suv', tipo: 'Visión',
    nombre: 'FlotaVisión', sub: 'Clasificación de vehículos',
    desc: 'Mide largo, ancho y área de vehículos desde una cámara cenital y los clasifica en compacto, sedán, SUV o pickup.',
    tags: ['Python', 'OpenCV', 'scikit-learn'] },
  { id: 'fire', repo: 'fire-smoke-detection-ai', tipo: 'Visión',
    nombre: 'Fire & Smoke AI', sub: 'Detección en tiempo real',
    desc: 'Detecta fuego y humo en video en tiempo real y lanza alertas apenas aparece un riesgo.',
    tags: ['Python', 'YOLOv8', 'Flask'] },
  { id: 'gesture', repo: 'gesture-arduino-ai', tipo: 'IoT',
    nombre: 'Gesture Arduino AI', sub: 'Control por gestos',
    desc: 'Controla un Arduino con gestos de la mano directamente desde el navegador, sin instalar nada.',
    tags: ['JavaScript', 'MediaPipe', 'Web Serial'] },
  { id: 'alerta', repo: 'alerta-academica', tipo: 'Machine Learning',
    nombre: 'Alerta Académica', sub: 'Predicción de rendimiento',
    desc: 'Analiza datos de estudiantes y predice su rendimiento académico para actuar a tiempo.',
    tags: ['Python', 'PyTorch', 'Firebase'] },
];

// Barras de "nivel" del estilo retro (de 0 a 10). Es una autoevaluacion:
// cambia los numeros a lo que tu sientas que es real.
export const NIVELES = [
  { nombre: 'Frontend', valor: 8 },
  { nombre: 'Bases de datos', valor: 7 },
  { nombre: 'Visión computacional', valor: 6 },
  { nombre: 'Machine Learning', valor: 6 },
  { nombre: 'Backend (subiendo)', valor: 3 },
];

// Linea de tiempo "Mi camino" del estilo aurora. actual: true marca donde estas hoy.
export const CAMINO = [
  { etapa: 'Formación', titulo: 'SENATI', lineas: ['Ingeniería de Software', 'con IA · ciclo IV'] },
  { etapa: 'Proyectos', titulo: 'IA y datos', lineas: ['Visión computacional,', 'ML y sistemas Oracle'] },
  { etapa: 'Ago 2026 – hoy', titulo: 'Sublitex', lineas: ['Practicante Frontend', 'en un equipo de 10'], actual: true },
  { etapa: 'Próximo paso', titulo: 'Full stack', lineas: ['Backend con NestJS', 'y APIs REST'] },
];
