import React, { Component, createRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import MyClassPage from '../Components/MyClassComponent_Task25';

export default class Task25 extends Component {
  constructor(props) {
    super(props);
    this.pageRef = createRef();
  }

  render() {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Type something..."
          placeholderTextColor="#ffffff66"
          onChangeText={(newText) => this.pageRef.current?.updateText(newText)}
        />

        <MyClassPage ref={this.pageRef} />
      </View>
    );
  }
}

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