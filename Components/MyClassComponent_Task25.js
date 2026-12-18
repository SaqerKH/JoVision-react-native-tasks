import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { styles } from '../Styles/styles';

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
      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Class Page</Text>
        <Text style={styles.bodyText}>
          {this.state.text === '' ? 'Waiting for text...' : this.state.text}
        </Text>
      </View>
    );
  }
}
