import React, { useRef } from 'react';
import { View, TextInput } from 'react-native';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task24';
import { styles } from '../Styles/styles';

const Task24 = () => {
  const pageRef = useRef(null);

  return (
    <View style={styles.screen}>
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
