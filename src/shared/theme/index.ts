import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';
import { shadows } from './shadows';
import { radius } from './radius';

export { colors, type Colors } from './colors';
export { spacing, type Spacing } from './spacing';
export { typography, type Typography } from './typography';
export { shadows, type Shadows } from './shadows';
export { radius, type Radius } from './radius';

export const theme = {
  colors,
  spacing,
  typography,
  shadows,
  radius,
} as const;

export type Theme = typeof theme;
