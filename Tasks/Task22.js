import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task22';

const Task22 = () => {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.parentText}>
        {text === '' ? 'Start typing below...' : text}
      </Text>

      <MyFunctionPage onTextChange={setText} />
    </View>
  );
};

export default Task22;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1E2E',
  },
  parentText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});