import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default class MyClassPage extends Component {
  constructor(props) {
    super(props);
    this.state = { text: '' };
  }

  updateText = (newText) => {
    this.setState({ text: newText });
  };

  componentDidMount() {
    console.log('MyClassPage loaded');
  }

  componentWillUnmount() {
    console.log('MyClassPage unloaded');
  }

  render() {
    return (
      <View style={styles.page}>
        <Text style={styles.title}>My Class Page</Text>
        <Text style={styles.childText}>
          {this.state.text === '' ? 'Waiting for text...' : this.state.text}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  page: {
    marginTop: 20,
    padding: 24,
    width: 300,
    borderRadius: 16,
    backgroundColor: '#2A2940',
    alignItems: 'center',
    boxShadow: '0 0 30px #6C63FF66',
  },
  title: { color: '#6C63FF', fontSize: 22, fontWeight: 'bold' },
  childText: { color: '#fff', fontSize: 18, marginTop: 12 },
});