import React, { Component } from 'react';
import { View, Text, TextInput } from 'react-native';
import { styles } from '../Styles/styles';

export default class MyClassPage extends Component {
  componentDidMount() {
    console.log('MyClassPage loaded');
  }

  componentWillUnmount() {
    console.log('MyClassPage unloaded');
  }

  render() {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Class Page</Text>
        <Text style={styles.cardSubtitle}>This is a custom class component.</Text>

        <TextInput
          style={styles.input}
          placeholder="Type something..."
          placeholderTextColor="#ffffff66"
          onChangeText={(newText) => this.props.onTextChange(newText)}
        />
      </View>
    );
  }
}
