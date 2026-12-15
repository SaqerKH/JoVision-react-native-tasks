import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MyFunctionPage = forwardRef(function MyFunctionPage(props, ref) {
  const [text, setText] = useState('');

  useImperativeHandle(ref, () => {
    return {
      updateText(newText) {
        setText(newText);
      },
    };
  }, []);

  useEffect(() => {
    console.log('MyFunctionPage loaded');
    return () => console.log('MyFunctionPage unloaded');
  }, []);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>My Function Page</Text>
      <Text style={styles.childText}>
        {text === '' ? 'Waiting for text...' : text}
      </Text>
    </View>
  );
});

export default MyFunctionPage;

const styles = StyleSheet.create({
  page: {
    marginTop: 20,
    padding: 24,
    width: 300,
    borderRadius: 16,
    backgroundColor: '#2A2940',
    alignItems: 'center',
    boxShadow: '0 0 30px #6C63FF66',
  },
  title: { color: '#6C63FF', fontSize: 22, fontWeight: 'bold' },
  childText: { color: '#fff', fontSize: 18, marginTop: 12 },
});