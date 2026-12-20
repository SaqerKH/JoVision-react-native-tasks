import React from 'react';
import { Text, TextInput } from 'react-native';
import { styles } from '../Styles/styles';

const LabeledInput = ({ label, ...inputProps }) => {
  return (
    <>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[styles.input, styles.inputTight]}
        placeholderTextColor="#ffffff66"
        {...inputProps}
      />
    </>
  );
};

export default LabeledInput;