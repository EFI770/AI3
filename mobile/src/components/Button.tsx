import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';

export const Button: React.FC<{ title: string; onPress: () => void; disabled?: boolean; style?: ViewStyle }> = ({
  title,
  onPress,
  disabled,
  style,
}) => {
  return (
    <Pressable
      style={[styles.button, disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#000',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
