import { content } from '../data/content';
import { commandDefs, themes, languages } from '../data/commands';

// Helper: create a line entry
const line = (value, type = 'text') => ({ type, value });
const blank = () => line('');
const divider = () => line('────────────────────────────────────────────────────', 'dim');

function buildHelp(lang) {
  const defs = commandDefs[lang];
  const labels = {
    es: 'Comandos disponibles',
    en: 'Available commands',
  };
  const rows = Object.entries(defs).map(([cmd, { usage, description }]) =>
    line(`  ${usage.padEnd(28)} ${description}`, 'help-row')
  );
  return [
    blank(),
    line(`┌─ ${labels[lang]} `, 'accent'),
    divider(),
    ...rows,
    blank(),
  ];
}

function buildAbout(lang) {
  const d = content[lang].about;
  const labels = {
    es: { name: 'Nombre', role: 'Rol', location: 'Ubicación', about: 'Acerca de' },
    en: { name: 'Name', role: 'Role', location: 'Location', about: 'About' },
  };
  const l = labels[lang];
  return [
    blank(),
    line(`┌─ ${d.title}`, 'accent'),
    divider(),
    line(`  ${l.name}     : ${d.name}`, 'text'),
    line(`  ${l.role}      : ${d.role}`, 'green'),
    line(`  ${l.location} : ${d.location}`, 'text'),
    blank(),
    ...d.summary.map((s) => line(`  ${s}`, 'text')),
    blank(),
  ];
}

function buildExperience(lang) {
  const d = content[lang].experience;
  const result = [
    blank(),
    line(`┌─ ${d.title}`, 'accent'),
    divider(),
  ];
  d.jobs.forEach((job, i) => {
    result.push(line(`  ${job.company}`, 'yellow'));
    result.push(line(`  ${job.role}  |  ${job.period}  |  ${job.location}`, 'cyan'));
    job.highlights.forEach((h) => result.push(line(`    • ${h}`, 'text')));
    if (i < d.jobs.length - 1) result.push(blank());
  });
  result.push(blank());
  return result;
}

function buildSkills(lang) {
  const d = content[lang].skills;
  const result = [
    blank(),
    line(`┌─ ${d.title}`, 'accent'),
    divider(),
  ];
  d.categories.forEach((cat) => {
    result.push(line(`  ${cat.name}`, 'cyan'));
    result.push(line(`    ${cat.items.join('  ·  ')}`, 'text'));
    result.push(blank());
  });
  return result;
}

function buildEducation(lang) {
  const d = content[lang].education;
  const result = [
    blank(),
    line(`┌─ ${d.title}`, 'accent'),
    divider(),
  ];
  d.items.forEach((item, i) => {
    result.push(line(`  ${item.institution}`, 'yellow'));
    result.push(line(`  ${item.degree}  |  ${item.period}`, 'cyan'));
    item.highlights.forEach((h) => result.push(line(`    • ${h}`, 'text')));
    if (i < d.items.length - 1) result.push(blank());
  });
  result.push(blank());
  return result;
}

function buildContact(lang) {
  const d = content[lang].contact;
  const result = [
    blank(),
    line(`┌─ ${d.title}`, 'accent'),
    divider(),
  ];
  d.items.forEach((item) => {
    result.push({
      type: 'link',
      label: item.label,
      value: item.value,
      href: item.href,
    });
  });
  result.push(blank());
  result.push(line(`  ${d.availability}`, 'green'));
  result.push(blank());
  return result;
}

function buildThemes(lang) {
  const labels = {
    es: { title: 'Temas disponibles', current: 'actual', use: 'Usar' },
    en: { title: 'Available themes', current: 'current', use: 'Use' },
  };
  const l = labels[lang];
  return [
    blank(),
    line(`┌─ ${l.title}`, 'accent'),
    divider(),
    ...themes.map((t) =>
      line(`  theme ${t.id.padEnd(12)} — ${t.name}: ${t.description}`, 'text')
    ),
    blank(),
  ];
}

function buildLanguages(lang) {
  const labels = {
    es: { title: 'Idiomas disponibles', use: 'Usar' },
    en: { title: 'Available languages', use: 'Use' },
  };
  const l = labels[lang];
  return [
    blank(),
    line(`┌─ ${l.title}`, 'accent'),
    divider(),
    ...languages.map((lg) =>
      line(`  lang ${lg.id.padEnd(6)} — ${lg.name}`, 'text')
    ),
    blank(),
  ];
}

function buildError(cmd, lang) {
  const msgs = {
    es: `Comando no encontrado: '${cmd}'. Escribe 'help' para ver los comandos disponibles.`,
    en: `Command not found: '${cmd}'. Type 'help' to see available commands.`,
  };
  return [blank(), line(msgs[lang], 'error'), blank()];
}

export function processCommand(raw, { lang, setLang, theme, setTheme }) {
  const parts = raw.trim().toLowerCase().split(/\s+/);
  const cmd = parts[0];
  const arg = parts[1];

  switch (cmd) {
    case 'help':
      return buildHelp(lang);

    case 'about':
      return buildAbout(lang);

    case 'experience':
      return buildExperience(lang);

    case 'skills':
      return buildSkills(lang);

    case 'education':
      return buildEducation(lang);

    case 'contact':
      return buildContact(lang);

    case 'themes':
      return buildThemes(lang);

    case 'theme': {
      if (!arg) {
        const msgs = {
          es: `Uso: theme [dracula|green|hacker]`,
          en: `Usage: theme [dracula|green|hacker]`,
        };
        return [blank(), line(msgs[lang], 'error'), blank()];
      }
      const ok = setTheme(arg);
      if (!ok) {
        const msgs = {
          es: `Tema '${arg}' no encontrado. Usa 'themes' para ver los disponibles.`,
          en: `Theme '${arg}' not found. Use 'themes' to see available ones.`,
        };
        return [blank(), line(msgs[lang], 'error'), blank()];
      }
      const msgs = {
        es: `Tema cambiado a '${arg}'.`,
        en: `Theme changed to '${arg}'.`,
      };
      return [blank(), line(msgs[lang], 'green'), blank()];
    }

    case 'languages':
      return buildLanguages(lang);

    case 'lang': {
      if (!arg) {
        const msgs = {
          es: `Uso: lang [es|en]`,
          en: `Usage: lang [es|en]`,
        };
        return [blank(), line(msgs[lang], 'error'), blank()];
      }
      const ok = setLang(arg);
      if (!ok) {
        const msgs = {
          es: `Idioma '${arg}' no disponible. Usa 'languages' para ver los disponibles.`,
          en: `Language '${arg}' not available. Use 'languages' to see available ones.`,
        };
        return [blank(), line(msgs[lang], 'error'), blank()];
      }
      const newLangName = arg === 'es' ? 'Español' : 'English';
      const msgs = {
        es: `Idioma cambiado a '${newLangName}'.`,
        en: `Language changed to '${newLangName}'.`,
      };
      // Show message in the new language
      return [blank(), line(msgs[arg] ?? msgs[lang], 'green'), blank()];
    }

    default:
      return buildError(cmd, lang);
  }
}
