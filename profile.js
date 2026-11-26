'use strict';

const TEXT = {
  en: {
    'meta.title': 'Anderson Costa — Embedded software',
    'meta.description': 'Anderson Costa, embedded software developer at AR2 Labs. Firmware, vehicle networks, and author of Fundamentos de CAN, J1939 e ISOBUS.',
    'nav.label': 'Primary navigation',
    'nav.home': 'Arcostasi — home',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.book': 'Book',
    'nav.contact': 'Contact',
    'language.label': 'Language',
    'hero.role': 'Embedded software developer',
    'hero.summary': 'I develop firmware and communication systems for agricultural and industrial equipment.',
    'hero.projects': 'View projects',
    'hero.book': 'Explore the book',
    'about.title': 'About',
    'about.summary': 'I’ve worked in software development since 1997. At AR2 Labs, I work on firmware, electronics, and hardware–software integration.',
    'about.firmware': 'Firmware & embedded systems',
    'about.firmwareBody': 'C/C++, microcontrollers, FreeRTOS, and embedded Linux.',
    'about.networks': 'Vehicle networks',
    'about.networksBody': 'CAN, SAE J1939, and ISOBUS (ISO 11783), including Virtual Terminal and Task Controller.',
    'about.diagnostics': 'Integration & diagnostics',
    'about.diagnosticsBody': 'Bus analysis and diagnostics on the bench and on the machine.',
    'projects.title': 'Selected projects',
    'projects.all': 'All repositories',
    'projects.torquebus': 'A vehicle network workbench for CAN capture, DBC decoding, diagnostics, and simulation.',
    'projects.avr': 'An offline Arduino simulator with a visual circuit editor, virtual peripherals, and diagnostics.',
    'projects.6502': 'A MOS 6502 simulator with an assembler, live bus visualization, and a test runner.',
    'projects.harbour': 'A compiler written in Rust for CA-Clipper and Harbour compatibility, with a C backend.',
    'projects.harbourStack': 'Rust · Compilers · C',
    'book.label': 'Technical book',
    'book.summary': 'A practical guide to the networks that connect tractors and implements, from the CAN physical layer to SAE J1939 and ISOBUS diagnostics.',
    'book.details': '22 chapters · 112 exercises · 4 diagnostic case studies',
    'book.sample': 'Read a free sample',
    'book.site': 'Visit Do Bit ao Campo',
    'book.coverAlt': 'Cover of Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contact',
    'contact.location': 'Maringá, Paraná, Brazil'
  },
  pt: {
    'meta.title': 'Anderson Costa — Software embarcado',
    'meta.description': 'Anderson Costa, desenvolvedor de software embarcado na AR2 Labs. Firmware, redes veiculares e autor de Fundamentos de CAN, J1939 e ISOBUS.',
    'nav.label': 'Navegação principal',
    'nav.home': 'Arcostasi — início',
    'nav.skip': 'Pular para o conteúdo',
    'nav.menu': 'Menu',
    'nav.close': 'Fechar',
    'nav.about': 'Sobre',
    'nav.projects': 'Projetos',
    'nav.book': 'Livro',
    'nav.contact': 'Contato',
    'language.label': 'Idioma',
    'hero.role': 'Desenvolvedor de software embarcado',
    'hero.summary': 'Desenvolvo firmware e sistemas de comunicação para equipamentos agrícolas e industriais.',
    'hero.projects': 'Ver projetos',
    'hero.book': 'Conhecer o livro',
    'about.title': 'Sobre',
    'about.summary': 'Trabalho com desenvolvimento de software desde 1997. Na AR2 Labs, atuo com firmware, eletrônica e integração entre hardware e software.',
    'about.firmware': 'Firmware e sistemas embarcados',
    'about.firmwareBody': 'C/C++, microcontroladores, FreeRTOS e Linux embarcado.',
    'about.networks': 'Redes veiculares',
    'about.networksBody': 'CAN, SAE J1939 e ISOBUS (ISO 11783), incluindo Terminal Virtual e Controlador de Tarefas.',
    'about.diagnostics': 'Integração e diagnóstico',
    'about.diagnosticsBody': 'Análise de barramentos e diagnóstico na bancada e na máquina.',
    'projects.title': 'Projetos selecionados',
    'projects.all': 'Todos os repositórios',
    'projects.torquebus': 'Bancada para redes veiculares com captura CAN, decodificação DBC, diagnóstico e simulação.',
    'projects.avr': 'Simulador offline de Arduino com editor visual de circuitos, periféricos virtuais e diagnóstico.',
    'projects.6502': 'Simulador de MOS 6502 com montador, visualização do barramento em tempo real e execução de testes.',
    'projects.harbour': 'Compilador escrito em Rust para compatibilidade com CA-Clipper e Harbour, com backend em C.',
    'projects.harbourStack': 'Rust · Compiladores · C',
    'book.label': 'Livro técnico',
    'book.summary': 'Um guia prático sobre as redes que conectam tratores e implementos, da camada física do CAN ao diagnóstico com SAE J1939 e ISOBUS.',
    'book.details': '22 capítulos · 112 exercícios · 4 estudos de caso de diagnóstico',
    'book.sample': 'Ler amostra gratuita',
    'book.site': 'Visitar Do Bit ao Campo',
    'book.coverAlt': 'Capa de Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contato',
    'contact.location': 'Maringá, Paraná, Brasil'
  },
  es: {
    'meta.title': 'Anderson Costa — Software embebido',
    'meta.description': 'Anderson Costa, desarrollador de software embebido en AR2 Labs. Firmware, redes de vehículos y autor de Fundamentos de CAN, J1939 e ISOBUS.',
    'nav.label': 'Navegación principal',
    'nav.home': 'Arcostasi — inicio',
    'nav.skip': 'Saltar al contenido',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'nav.about': 'Perfil',
    'nav.projects': 'Proyectos',
    'nav.book': 'Libro',
    'nav.contact': 'Contacto',
    'language.label': 'Idioma',
    'hero.role': 'Desarrollador de software embebido',
    'hero.summary': 'Desarrollo firmware y sistemas de comunicación para equipos agrícolas e industriales.',
    'hero.projects': 'Ver proyectos',
    'hero.book': 'Conocer el libro',
    'about.title': 'Perfil',
    'about.summary': 'Trabajo en desarrollo de software desde 1997. En AR2 Labs me dedico al firmware, la electrónica y la integración entre hardware y software.',
    'about.firmware': 'Firmware y sistemas embebidos',
    'about.firmwareBody': 'C/C++, microcontroladores, FreeRTOS y Linux embebido.',
    'about.networks': 'Redes de vehículos',
    'about.networksBody': 'CAN, SAE J1939 e ISOBUS (ISO 11783), incluidos el Terminal Virtual y el Controlador de Tareas.',
    'about.diagnostics': 'Integración y diagnóstico',
    'about.diagnosticsBody': 'Análisis del bus y diagnóstico en el banco de pruebas y en la máquina.',
    'projects.title': 'Proyectos seleccionados',
    'projects.all': 'Todos los repositorios',
    'projects.torquebus': 'Herramienta para redes de vehículos con captura CAN, decodificación DBC, diagnóstico y simulación.',
    'projects.avr': 'Simulador de Arduino sin conexión con editor visual de circuitos, periféricos virtuales y diagnóstico.',
    'projects.6502': 'Simulador MOS 6502 con ensamblador, visualización del bus en tiempo real y ejecución de pruebas.',
    'projects.harbour': 'Compilador escrito en Rust para ofrecer compatibilidad con CA-Clipper y Harbour, con backend en C.',
    'projects.harbourStack': 'Rust · Compiladores · C',
    'book.label': 'Libro técnico',
    'book.summary': 'Una guía práctica sobre las redes que conectan tractores e implementos, desde la capa física de CAN hasta el diagnóstico con SAE J1939 e ISOBUS.',
    'book.details': '22 capítulos · 112 ejercicios · 4 casos de diagnóstico',
    'book.sample': 'Leer una muestra gratuita',
    'book.site': 'Visitar Do Bit ao Campo',
    'book.coverAlt': 'Portada de Fundamentos de CAN, J1939 e ISOBUS',
    'contact.title': 'Contacto',
    'contact.location': 'Maringá, Paraná, Brasil'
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
