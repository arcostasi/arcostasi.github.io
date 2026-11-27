'use strict';

const TEXT = {
  en: {
    'meta.title': 'Anderson Costa — Software developer',
    'meta.description': 'Anderson Costa’s portfolio of open-source projects, simulators, teaching examples, and experiments in software and electronics.',
    'nav.label': 'Primary navigation',
    'nav.home': 'Arcostasi — home',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.book': 'Publication',
    'nav.contact': 'Contact',
    'language.label': 'Language',
    'hero.role': 'Software developer',
    'hero.summary': 'I’ve been developing software since 1997. On GitHub I share simulators, developer tools, and hands-on experiments in electronics and computing.',
    'hero.projects': 'Explore projects',
    'hero.preview': 'Code editor and simulated Arduino Uno circuit in AVR8js Electron Playground',
    'projects.title': 'Selected projects',
    'projects.all': 'All repositories',
    'projects.more': 'More from GitHub',
    'projects.learning': 'Teaching & practice',
    'projects.experiments': 'Experiments',
    'projects.tools': 'Tools & applications',
    'projects.springName': 'REST APIs with Spring',
    'about.title': 'About',
    'about.summary': 'At AR2 Labs I work on firmware, electronics, and hardware–software integration for agricultural and industrial automation. My public projects also cover web and desktop applications, compilers, and retrocomputing.',
    'about.stack': 'Technical stack',
    'about.languages': 'Languages',
    'about.platforms': 'Platforms & tools',
    'about.platformList': 'Embedded Linux, FreeRTOS, Electron, Node.js, Git, and CMake',
    'about.networks': 'Vehicle networks',
    'about.networkList': 'CAN, CANopen, SAE J1939, ISOBUS (ISO 11783), and LIN',
    'book.label': 'Technical book',
    'book.summary': 'A practical guide to the networks that connect tractors and implements, from the CAN physical layer to SAE J1939 and ISOBUS diagnostics.',
    'book.details': '217 pages · 22 chapters · 112 exercises · 4 diagnostic case studies',
    'book.sample': 'Read a free sample',
    'book.site': 'Visit Do Bit ao Campo',
    'book.coverAlt': 'Cover of Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contact',
    'contact.location': 'Maringá, Paraná, Brazil',
    'projects.torquebus': 'A vehicle network workbench for CAN capture, DBC decoding, diagnostics, and simulation.',
    'projects.avr': 'An offline Arduino simulator with a visual circuit editor, virtual peripherals, and diagnostics.',
    'projects.6502': 'A MOS 6502 simulator with an assembler, live bus visualization, and a test runner.',
    'projects.harbour': 'A compiler written in Rust for CA-Clipper and Harbour compatibility, with a C backend.',
    'projects.wokwi': 'Arduino and Franzininho circuits to run in the browser.',
    'projects.picsim': 'Practice Assembly and C/C++ with simulated PIC and AVR chips.',
    'projects.spring': 'Slides and hands-on exercises from the Matera course.',
    'projects.javatari': 'An Atari 2600 emulator built into a CX40 joystick with an ESP32.',
    'projects.pico': 'Raspberry Pi Pico projects and experiments in MicroPython.',
    'projects.bernoulli': 'A TypeScript exercise that implements Bernoulli’s equation.',
    'projects.tx02': 'Markdown editing with live A4 preview, math, and diagrams.',
    'projects.turbo': 'A modern C++ take on the classic Turbo C++ terminal IDE.',
    'projects.clawd': 'A browser-based pixel-art editor for creating and exporting stickers.'
  },
  pt: {
    'meta.title': 'Anderson Costa — Desenvolvedor de software',
    'meta.description': 'Portfólio de Anderson Costa com projetos de código aberto, simuladores, exemplos didáticos e experimentos em software e eletrônica.',
    'nav.label': 'Navegação principal',
    'nav.home': 'Arcostasi — início',
    'nav.skip': 'Pular para o conteúdo',
    'nav.menu': 'Menu',
    'nav.close': 'Fechar',
    'nav.projects': 'Projetos',
    'nav.about': 'Sobre',
    'nav.book': 'Publicação',
    'nav.contact': 'Contato',
    'language.label': 'Idioma',
    'hero.role': 'Desenvolvedor de software',
    'hero.summary': 'Desenvolvo software desde 1997. No GitHub, compartilho simuladores, ferramentas de desenvolvimento e experimentos em eletrônica e computação.',
    'hero.projects': 'Explorar projetos',
    'hero.preview': 'Editor de código e circuito simulado com Arduino Uno no AVR8js Electron Playground',
    'projects.title': 'Projetos em destaque',
    'projects.all': 'Todos os repositórios',
    'projects.more': 'Mais projetos no GitHub',
    'projects.learning': 'Ensino e prática',
    'projects.experiments': 'Experimentos',
    'projects.tools': 'Ferramentas e aplicações',
    'projects.springName': 'APIs REST com Spring',
    'about.title': 'Sobre',
    'about.summary': 'Na AR2 Labs, trabalho com firmware, eletrônica e integração entre hardware e software para automação agrícola e industrial. Meus projetos públicos também passam por aplicações web e desktop, compiladores e retrocomputação.',
    'about.stack': 'Tecnologias',
    'about.languages': 'Linguagens',
    'about.platforms': 'Plataformas e ferramentas',
    'about.platformList': 'Linux embarcado, FreeRTOS, Electron, Node.js, Git e CMake',
    'about.networks': 'Redes veiculares',
    'about.networkList': 'CAN, CANopen, SAE J1939, ISOBUS (ISO 11783) e LIN',
    'book.label': 'Livro técnico',
    'book.summary': 'Um guia prático sobre as redes que conectam tratores e implementos, da camada física do CAN ao diagnóstico com SAE J1939 e ISOBUS.',
    'book.details': '217 páginas · 22 capítulos · 112 exercícios · 4 estudos de caso de diagnóstico',
    'book.sample': 'Ler amostra gratuita',
    'book.site': 'Visitar Do Bit ao Campo',
    'book.coverAlt': 'Capa de Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contato',
    'contact.location': 'Maringá, Paraná, Brasil',
    'projects.torquebus': 'Bancada para redes veiculares com captura CAN, decodificação DBC, diagnóstico e simulação.',
    'projects.avr': 'Simulador offline de Arduino com editor visual de circuitos, periféricos virtuais e diagnóstico.',
    'projects.6502': 'Simulador de MOS 6502 com montador, visualização do barramento em tempo real e execução de testes.',
    'projects.harbour': 'Compilador escrito em Rust para compatibilidade com CA-Clipper e Harbour, com backend em C.',
    'projects.wokwi': 'Circuitos com Arduino e Franzininho para simular no navegador.',
    'projects.picsim': 'Exemplos para praticar Assembly e C/C++ com PIC e AVR simulados.',
    'projects.spring': 'Slides e exercícios do Curso de Férias da Matera.',
    'projects.javatari': 'Emulador de Atari 2600 integrado a um joystick CX40 com ESP32.',
    'projects.pico': 'Projetos e experimentos com Raspberry Pi Pico em MicroPython.',
    'projects.bernoulli': 'Implementação da equação de Bernoulli para estudar tipagem em TypeScript.',
    'projects.tx02': 'Editor Markdown com prévia em A4, fórmulas e diagramas.',
    'projects.turbo': 'Uma versão em C++ moderno do clássico IDE Turbo C++ para terminal.',
    'projects.clawd': 'Editor de pixel art no navegador para criar e exportar figurinhas.'
  },
  es: {
    'meta.title': 'Anderson Costa — Desarrollador de software',
    'meta.description': 'Portafolio de Anderson Costa con proyectos de código abierto, simuladores, ejemplos didácticos y experimentos en software y electrónica.',
    'nav.label': 'Navegación principal',
    'nav.home': 'Arcostasi — inicio',
    'nav.skip': 'Saltar al contenido',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.projects': 'Proyectos',
    'nav.about': 'Perfil',
    'nav.book': 'Publicación',
    'nav.contact': 'Contacto',
    'language.label': 'Idioma',
    'hero.role': 'Desarrollador de software',
    'hero.summary': 'Desarrollo software desde 1997. En GitHub comparto simuladores, herramientas de desarrollo y experimentos en electrónica e informática.',
    'hero.projects': 'Explorar proyectos',
    'hero.preview': 'Editor de código y circuito simulado con Arduino Uno en AVR8js Electron Playground',
    'projects.title': 'Proyectos destacados',
    'projects.all': 'Todos los repositorios',
    'projects.more': 'Más proyectos en GitHub',
    'projects.learning': 'Enseñanza y práctica',
    'projects.experiments': 'Experimentos',
    'projects.tools': 'Herramientas y aplicaciones',
    'projects.springName': 'API REST con Spring',
    'about.title': 'Perfil',
    'about.summary': 'En AR2 Labs trabajo con firmware, electrónica e integración de hardware y software para la automatización agrícola e industrial. Mis proyectos públicos también abarcan aplicaciones web y de escritorio, compiladores y retroinformática.',
    'about.stack': 'Tecnologías',
    'about.languages': 'Lenguajes',
    'about.platforms': 'Plataformas y herramientas',
    'about.platformList': 'Linux embebido, FreeRTOS, Electron, Node.js, Git y CMake',
    'about.networks': 'Redes de vehículos',
    'about.networkList': 'CAN, CANopen, SAE J1939, ISOBUS (ISO 11783) y LIN',
    'book.label': 'Libro técnico',
    'book.summary': 'Una guía práctica sobre las redes que conectan tractores e implementos, desde la capa física de CAN hasta el diagnóstico con SAE J1939 e ISOBUS.',
    'book.details': '217 páginas · 22 capítulos · 112 ejercicios · 4 casos de diagnóstico',
    'book.sample': 'Leer una muestra gratuita',
    'book.site': 'Visitar Do Bit ao Campo',
    'book.coverAlt': 'Portada de Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contacto',
    'contact.location': 'Maringá, Paraná, Brasil',
    'projects.torquebus': 'Herramienta para redes de vehículos con captura CAN, decodificación DBC, diagnóstico y simulación.',
    'projects.avr': 'Simulador de Arduino sin conexión con editor visual de circuitos, periféricos virtuales y diagnóstico.',
    'projects.6502': 'Simulador MOS 6502 con ensamblador, visualización del bus en tiempo real y ejecución de pruebas.',
    'projects.harbour': 'Compilador escrito en Rust para ofrecer compatibilidad con CA-Clipper y Harbour, con backend en C.',
    'projects.wokwi': 'Circuitos con Arduino y Franzininho para simular en el navegador.',
    'projects.picsim': 'Ejemplos para practicar ensamblador y C/C++ con chips PIC y AVR simulados.',
    'projects.spring': 'Diapositivas y ejercicios del curso de verano de Matera.',
    'projects.javatari': 'Emulador de Atari 2600 integrado en un joystick CX40 con ESP32.',
    'projects.pico': 'Proyectos y experimentos con Raspberry Pi Pico en MicroPython.',
    'projects.bernoulli': 'Implementación de la ecuación de Bernoulli para practicar el tipado en TypeScript.',
    'projects.tx02': 'Editor Markdown con vista previa en A4, fórmulas y diagramas.',
    'projects.turbo': 'Una versión en C++ moderno del clásico IDE Turbo C++ para terminal.',
    'projects.clawd': 'Editor de pixel art en el navegador para crear y exportar pegatinas.'
  }
};

const html = document.documentElement;
const header = document.querySelector('.topo');
const menuButton = document.querySelector('.nav-toggle');
const menuLinks = document.getElementById('nav-links');
const languageGroup = document.querySelector('.idiomas');
const languageButtons = languageGroup.querySelectorAll('button');
const mobile = window.matchMedia('(max-width: 720px)');
const preferenceKey = 'arcostasi-language';
let language = 'en';
let menuOpen = false;

function updateMenuButton() {
  menuButton.textContent = TEXT[language][menuOpen ? 'nav.close' : 'nav.menu'];
  menuButton.setAttribute('aria-expanded', String(menuOpen));
}

function setMenu(open) {
  menuOpen = open;
  menuLinks.hidden = mobile.matches && !open;
  updateMenuButton();
}

function setLanguage(next) {
  language = next;
  const copy = TEXT[language];
  html.lang = language === 'pt' ? 'pt-BR' : language;
  document.title = copy['meta.title'];

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = copy[element.dataset.i18n];
  }

  for (const attribute of ['aria-label', 'alt', 'content']) {
    const translation = attribute === 'aria-label' ? 'aria' : attribute;
    const marker = 'data-i18n-' + translation;
    for (const element of document.querySelectorAll('[' + marker + ']')) {
      element.setAttribute(attribute, copy[element.getAttribute(marker)]);
    }
  }

  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }

  updateMenuButton();
}

function syncNavigation() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

function syncHeaderShadow() {
  header.classList.toggle('scrolled', window.scrollY > 12);
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(preferenceKey);
} catch { /* Preference storage is optional. */ }

if (Object.hasOwn(TEXT, savedLanguage)) setLanguage(savedLanguage);

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.language);
    try {
      localStorage.setItem(preferenceKey, language);
    } catch { /* Preference storage is optional. */ }
  });
}

menuButton.addEventListener('click', () => setMenu(!menuOpen));
menuLinks.addEventListener('click', event => {
  if (menuOpen && event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (menuOpen && event.key === 'Escape') {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (menuOpen && !header.contains(event.target)) setMenu(false);
});

mobile.addEventListener('change', syncNavigation);
window.addEventListener('scroll', syncHeaderShadow, { passive: true });
header.classList.add('interativa');
languageGroup.hidden = false;
syncNavigation();
syncHeaderShadow();
