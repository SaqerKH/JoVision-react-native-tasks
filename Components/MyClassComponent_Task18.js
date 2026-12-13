import React, { Component } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default class MyClassComponent_Task18 extends Component {
  constructor(props) {
    super(props);
    this.state = { isLoading: true };
  }

  componentDidMount() {
    this.timerId = setTimeout(this.hideLoading, 5000);
  }

  componentWillUnmount() {
    clearTimeout(this.timerId);
  }

  hideLoading = () => {
    this.setState({ isLoading: false });
  };

  render() {
    return (
      <View style={styles.container}>
        {this.state.isLoading ? (
          <>
            <ActivityIndicator size="large" color="#6C63FF" />
            <Text style={styles.loadingText}>Loading...</Text>
          </>
        ) : (
          <Text style={styles.name}>Saqer</Text>
        )}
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
  loadingText: { marginTop: 12, color: '#ffffff99', fontSize: 16 },
  name: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
});