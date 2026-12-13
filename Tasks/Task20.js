import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16'
import MyClassPage from '../Components/MyClassComponent_Task20';

export default class Task20 extends Component {
  constructor(props) {
    super(props);
    this.state = { showPage: false };
    this.togglePage = this.togglePage.bind(this);
  }

  togglePage() {
    this.setState({ showPage: !this.state.showPage });
  }

  render() {
    return (
      <View style={styles.container}>
        <MyFunctionalComponent_Task16
          onPress={this.togglePage}
          title = {<Text style={styles.buttonText}>
            {this.state.showPage ? 'Hide' : 'Show'}
          </Text>}
          />

        {this.state.showPage && <MyClassPage />}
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
});