import React, { useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { styles } from '../Styles/styles';

const MyFunctionPage = ({ onTextChange }) => {
  useEffect(() => {
    console.log('MyFunctionPage loaded');

    return () => {
      console.log('MyFunctionPage unloaded');
    };
  }, []);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>My Function Page</Text>
      <Text style={styles.cardSubtitle}>This is a custom functional component.</Text>

      <TextInput
        style={styles.input}
        placeholder="Type something..."
        placeholderTextColor="#ffffff66"
        onChangeText={(newText) => onTextChange && onTextChange(newText)}
      />
    </View>
  );
};

export default MyFunctionPage;
