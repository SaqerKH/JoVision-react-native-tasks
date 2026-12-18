import React, { Component } from 'react';
import { View, Text } from 'react-native';
import MyClassPage from '../Components/MyClassComponent_Task23';
import { styles } from '../Styles/styles';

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
      <View style={styles.screen}>
        <Text style={styles.heading}>
          {this.state.text === '' ? 'Start typing below...' : this.state.text}
        </Text>

        <MyClassPage onTextChange={this.handleTextChange} />
      </View>
    );
  }
}
