export const SAKURA_SUNSET_STYLE = `
  <style data-variant="sakura-sunset">
    body { background: #2f212b !important; }
    .dock { border-color: rgba(255, 236, 243, 0.13) !important; background: rgba(48, 33, 43, 0.76) !important; }
  </style>
`;

export const MAPLE_AUTUMN_STYLE = `
  <style data-variant="maple-autumn">
    body { background: #21292f !important; }
    .dock { border-color: rgba(228, 240, 246, 0.13) !important; background: rgba(33, 41, 47, 0.76) !important; }
  </style>
`;

export const SEQUOIA_MIST_STYLE = `
  <style data-variant="sequoia-mist">
    body { background: #26302a !important; }
    .dock { border-color: rgba(236, 244, 232, 0.13) !important; background: rgba(38, 48, 40, 0.76) !important; }
  </style>
`;

export function applySakuraSunsetVariant(source: string): string {
  return source.replace('<body', '<body data-theme="sakura-sunset"');
}

export function applyMapleAutumnVariant(source: string): string {
  return source.replace('<body', '<body data-theme="maple-autumn"');
}

export function applySequoiaMistVariant(source: string): string {
  return source.replace('<body', '<body data-theme="sequoia-mist"');
}
