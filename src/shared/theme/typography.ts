import { TextStyle } from 'react-native';

export const typography = {
  display: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: '800',
  } as TextStyle,

  h1: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  } as TextStyle,

  h2: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  } as TextStyle,

  h3: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
  } as TextStyle,

  h4: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
  } as TextStyle,

  body: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400',
  } as TextStyle,

  bodyLarge: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '400',
  } as TextStyle,

  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  } as TextStyle,

  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  } as TextStyle,

  captionSmall: {
    fontSize: 11,
    lineHeight: 13,
    fontWeight: '400',
  } as TextStyle,

  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  } as TextStyle,

  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
  } as TextStyle,

  buttonSmall: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  } as TextStyle,
} as const;

export type Typography = typeof typography;
