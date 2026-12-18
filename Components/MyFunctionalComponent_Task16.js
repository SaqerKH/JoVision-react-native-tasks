import React from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from '../Styles/styles';

export default function MyFunctionalComponent_Task16({ title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}
