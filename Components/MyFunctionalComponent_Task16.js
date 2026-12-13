import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function MyFunctionalComponent_Task16({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    margin: 20,
    paddingVertical: 15,
    paddingHorizontal: 35,
    backgroundColor: '#6C63FF',
    borderRadius: 50,
    boxShadow: '0 0 20px #6C63FF',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
});