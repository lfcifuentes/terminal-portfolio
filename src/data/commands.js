export const commandDefs = {
  es: {
    help: {
      description: 'Muestra todos los comandos disponibles',
      usage: 'help',
    },
    about: {
      description: 'Información sobre mí',
      usage: 'about',
    },
    experience: {
      description: 'Mi experiencia laboral',
      usage: 'experience',
    },
    skills: {
      description: 'Mis habilidades técnicas',
      usage: 'skills',
    },
    education: {
      description: 'Mi formación académica',
      usage: 'education',
    },
    contact: {
      description: 'Información de contacto',
      usage: 'contact',
    },
    lang: {
      description: 'Cambiar idioma (es | en)',
      usage: 'lang [es|en]',
    },
    languages: {
      description: 'Ver idiomas disponibles',
      usage: 'languages',
    },
    theme: {
      description: 'Cambiar tema visual',
      usage: 'theme [dracula|green|hacker]',
    },
    themes: {
      description: 'Ver temas disponibles',
      usage: 'themes',
    },
    clear: {
      description: 'Limpiar la terminal',
      usage: 'clear',
    },
  },
  en: {
    help: {
      description: 'Show all available commands',
      usage: 'help',
    },
    about: {
      description: 'Information about me',
      usage: 'about',
    },
    experience: {
      description: 'My work experience',
      usage: 'experience',
    },
    skills: {
      description: 'My technical skills',
      usage: 'skills',
    },
    education: {
      description: 'My education',
      usage: 'education',
    },
    contact: {
      description: 'Contact information',
      usage: 'contact',
    },
    lang: {
      description: 'Switch language (es | en)',
      usage: 'lang [es|en]',
    },
    languages: {
      description: 'View available languages',
      usage: 'languages',
    },
    theme: {
      description: 'Change visual theme',
      usage: 'theme [dracula|green|hacker]',
    },
    themes: {
      description: 'View available themes',
      usage: 'themes',
    },
    clear: {
      description: 'Clear the terminal',
      usage: 'clear',
    },
  },
};

export const themes = [
  { id: 'dracula', name: 'Dracula', description: 'Purple tones, elegant and dark' },
  { id: 'green', name: 'Green Classic', description: 'Classic Matrix green phosphor' },
  { id: 'hacker', name: 'Hacker Modern', description: 'Cyan/blue neon glow' },
];

export const languages = [
  { id: 'es', name: 'Español' },
  { id: 'en', name: 'English' },
];
