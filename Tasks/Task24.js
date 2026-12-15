import React, { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task24';

const Task24 = () => {
  const pageRef = useRef(null);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Type something..."
        placeholderTextColor="#ffffff66"
        onChangeText={(newText) => pageRef.current?.updateText(newText)}
      />

      <MyFunctionPage ref={pageRef} />
    </View>
  );
};

export default Task24;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1E2E',
  },
  input: {
    width: 300,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#6C63FF55',
    backgroundColor: '#ffffff0f',
    color: '#fff',
    fontSize: 16,
  },
});