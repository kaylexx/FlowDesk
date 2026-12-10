// Names of the approved icon masters in assets/icons/ (ASSET_SPECIFICATION §3.2). Checked by tests/unit/d1-components.test.ts.
export const ICON_NAMES = [
  'alert-circle',
  'arrow-right',
  'calendar',
  'check',
  'clock',
  'close',
  'dashboard',
  'dot',
  'file-text',
  'folder',
  'half-circle',
  'history',
  'info',
  'link',
  'lock',
  'menu',
  'plus',
  'receipt',
  'search',
  'sliders',
  'spinner',
  'stop',
  'user',
] as const;

export type IconName = (typeof ICON_NAMES)[number];
