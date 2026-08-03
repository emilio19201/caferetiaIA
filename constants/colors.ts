// constants/colors.ts

export const Colors = {
  primary: '#33210d',
  secondary: '#725a39',
  background: '#fcf9f8',
  'surface-container': '#f0eded',
  'surface-container-low': '#f6f3f2',
  'surface-container-high': '#eae7e7',
  'surface-container-lowest': '#ffffff',
  'on-surface': '#1b1c1c',
  'on-surface-variant': '#4e453d',
  outline: '#80756c',
  'outline-variant': '#d2c4ba',
  error: '#ba1a1a',
  'error-container': '#ffdad6',
  'on-error': '#ffffff',
  'on-primary': '#ffffff',
  'on-secondary': '#ffffff',
  'secondary-container': '#fbdbb0',
  'on-secondary-container': '#765f3d',
  'primary-container': '#4b3621',
  'on-primary-container': '#bd9f83',
  'surface-tint': '#725a42',
  'surface-dim': '#dcd9d9',
  'surface-bright': '#fcf9f8',
  'inverse-surface': '#303030',
  'inverse-on-surface': '#f3f0f0',
  'inverse-primary': '#e1c1a4',
};

export type ColorKey = keyof typeof Colors;