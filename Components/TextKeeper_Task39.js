import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { saveText } from '../Store/savedTextSlice';
import { styles } from '../Styles/styles';

const TextKeeper = () => {
  const dispatch = useDispatch();
  const savedText = useSelector((state) => state.savedText.value);

  const [text, setText] = useState(savedText);

  const latestText = useRef(text);

  const handleChange = (newText) => {
    setText(newText);
    latestText.current = newText;
  };

  useEffect(() => {
    console.log('TextKeeper mounted');

    return () => {
      console.log('TextKeeper unmounted, saving:', latestText.current);
      dispatch(saveText(latestText.current));
    };
  }, [dispatch]);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Component One</Text>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={handleChange}
        placeholder="Type something..."
        placeholderTextColor="#ffffff66"
      />
    </View>
  );
};

export default TextKeeper;