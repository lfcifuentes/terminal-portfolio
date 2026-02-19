export function getBannerLines(lang) {
  const ascii = [
    '  ╔══════════════════════════════════════╗',
    '  ║                                      ║',
    '  ║            Lcifuentes.dev            ║',
    '  ║                                      ║',
    '  ╚══════════════════════════════════════╝',
    '',
  ];

  const subtitle = {
    es: [
      '  Full Stack Developer  ·  Open Source  ·  Problem Solver',
      '',
      '  Bienvenido a mi portafolio interactivo.',
      '  Escribe "help" para ver los comandos disponibles.',
      '',
    ],
    en: [
      '  Full Stack Developer  ·  Open Source  ·  Problem Solver',
      '',
      '  Welcome to my interactive portfolio.',
      '  Type "help" to see available commands.',
      '',
    ],
  };

  return [
    ...ascii.map((l) => ({ type: 'banner', value: l })),
    ...subtitle[lang].map((l) => ({ type: l === '' ? 'text' : 'dim', value: l })),
  ];
}
