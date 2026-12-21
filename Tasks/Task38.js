import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { TextContext } from '../Contexts/TextContext_Task38';
import InputWithText from '../Components/InputWithText_Task38';
import { styles } from '../Styles/styles';

const Task38 = () => {
  const [text, setText] = useState('');

  return (
    <TextContext value={{ text, setText }}>
      <View style={styles.page}>
        <Text style={styles.heading}>Shared Text</Text>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.centeredScrollContent}
        >
          <InputWithText label="Input 1" />
          <InputWithText label="Input 2" />
          <InputWithText label="Input 3" />
          <InputWithText label="Input 4" />
        </ScrollView>
      </View>
    </TextContext>
  );
};

export default Task38;