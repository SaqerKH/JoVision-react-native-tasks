import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyClassPage from '../Components/MyClassComponent_Task23';

export default class Task23 extends Component {
  constructor(props) {
    super(props);
    this.state = { text: '' };
    this.handleTextChange = this.handleTextChange.bind(this);
  }

  handleTextChange(newText) {
    this.setState({ text: newText });
  }

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.parentText}>
          {this.state.text === '' ? 'Start typing below...' : this.state.text}
        </Text>

        <MyClassPage onTextChange={this.handleTextChange} />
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
  parentText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});