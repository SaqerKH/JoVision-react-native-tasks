import React, { Component } from 'react';
import { Text } from 'react-native';
import { TextContext } from '../Contexts/TextContext_Task38';
import { styles } from '../Styles/styles';

export default class ClassText extends Component {
  static contextType = TextContext;

  render() {
    const { text } = this.context;
    return <Text style={styles.bodyText}>{text === '' ? '(nothing typed yet)' : text}</Text>;
  }
}