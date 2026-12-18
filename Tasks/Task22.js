import React, { useState } from 'react';
import { View, Text } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task22';
import { styles } from '../Styles/styles';

const Task22 = () => {
  const [text, setText] = useState('');

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>
        {text === '' ? 'Start typing below...' : text}
      </Text>

      <MyFunctionPage onTextChange={setText} />
    </View>
  );
};

export default Task22;
