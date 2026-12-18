import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { styles } from '../Styles/styles';

export default class MyClassComponent_Task19 extends Component {
  render() {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Class Component</Text>
        <Text style={styles.cardSubtitle}>This is a custom class component.</Text>
      </View>
    );
  }
}
