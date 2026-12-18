import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { View, Text } from 'react-native';
import { styles } from '../Styles/styles';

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
    <View style={styles.card}>
      <Text style={styles.cardTitle}>My Function Page</Text>
      <Text style={styles.bodyText}>
        {text === '' ? 'Waiting for text...' : text}
      </Text>
    </View>
  );
});

export default MyFunctionPage;
