import React from 'react';
import { View, Text, StyleSheet, TextStyle } from 'react-native';
import { colors, radius } from '../theme';

export type AvatarSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface AvatarProps {
  text: string;
  size?: AvatarSize;
  backgroundColor?: string;
  textColor?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  text,
  size = 'medium',
  backgroundColor = colors.primary,
  textColor = colors.text.inverse,
}) => {
  const initial = text.charAt(0).toUpperCase();

  return (
    <View style={[styles.container, styles[size], { backgroundColor }]}>
      <Text
        style={[
          styles.text,
          styles[`${size}Text` as keyof typeof styles],
          { color: textColor },
        ]}
      >
        {initial}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.lg,
  },

  small: {
    width: 32,
    height: 32,
  },
  medium: {
    width: 48,
    height: 48,
  },
  large: {
    width: 64,
    height: 64,
  },
  xlarge: {
    width: 80,
    height: 80,
  },

  text: {
    fontWeight: 'bold',
  },
  smallText: {
    fontSize: 14,
  } as TextStyle,
  mediumText: {
    fontSize: 20,
  } as TextStyle,
  largeText: {
    fontSize: 28,
  } as TextStyle,
  xlargeText: {
    fontSize: 32,
  } as TextStyle,
});
