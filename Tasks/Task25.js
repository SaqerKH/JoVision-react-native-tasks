import React, { Component, createRef } from 'react';
import { View, TextInput } from 'react-native';
import MyClassPage from '../Components/MyClassComponent_Task25';
import { styles } from '../Styles/styles';

export default class Task25 extends Component {
  constructor(props) {
    super(props);
    this.pageRef = createRef();
  }

  render() {
    return (
      <View style={styles.screen}>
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
