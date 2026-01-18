import React from 'react';
import { TextInput, StyleSheet, ViewStyle } from 'react-native';

export const Input: React.FC<{ value: string; onChangeText: (t: string) => void; placeholder?: string; multiline?: boolean; style?: ViewStyle }> = ({
  value,
  onChangeText,
  placeholder,
  multiline,
  style,
}) => {
  return (
    <TextInput
      style={[styles.input, multiline && styles.multiline, style]}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      multiline={multiline}
      textAlignVertical={multiline ? 'top' : 'auto'}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  multiline: {
    minHeight: 120,
  },
});
