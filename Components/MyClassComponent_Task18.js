import React, { Component } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from '../Styles/styles';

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
      <View style={styles.screen}>
        {this.state.isLoading ? (
          <>
            <ActivityIndicator size="large" color="#6C63FF" />
            <Text style={styles.mutedText}>Loading...</Text>
          </>
        ) : (
          <Text style={styles.heading}>Saqer</Text>
        )}
      </View>
    );
  }
}
