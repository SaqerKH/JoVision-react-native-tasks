import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default class MyClassPage extends Component {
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
        <Text style={styles.subtitle}>This is a custom class component.</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  page: {
    marginTop: 10,
    padding: 24,
    width: 300,
    borderRadius: 16,
    backgroundColor: '#2A2940',
    alignItems: 'center',
    boxShadow: '0 0 30px #6C63FF66',
  },
  title: { color: '#6C63FF', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#fff', fontSize: 16, marginTop: 8 },
});