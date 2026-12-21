import React, { useContext } from 'react';
import { View, Text, TextInput } from 'react-native';
import { TextContext } from '../Contexts/TextContext_Task38';
import ClassText from './ClassText_Task38';
import { styles } from '../Styles/styles';

const InputWithText = ({ label }) => {
  const { text, setText } = useContext(TextContext);

  return (
    <View style={[styles.card, styles.cardSpaced]}>
      <Text style={styles.cardTitle}>{label}</Text>

      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Type something..."
        placeholderTextColor="#ffffff66"
      />

      <ClassText />
    </View>
  );
};

export default InputWithText;