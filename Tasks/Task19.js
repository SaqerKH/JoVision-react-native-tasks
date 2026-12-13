import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import MyClassComponent_Task19 from '../Components/MyClassComponent_Task19';

export default class Task19 extends Component {
  constructor(props) {
    super(props);
    this.state = { showPage: false };
    this.handleShow = this.handleShow.bind(this);
  }

  handleShow() {
    this.setState({ showPage: true });
  }

  render() {
    return (
      <View style={styles.container}>
        <MyFunctionalComponent_Task16
          onPress={this.handleShow}
          title=<Text style={styles.buttonText}>Show</Text>
         />

        {this.state.showPage && <MyClassComponent_Task19 />}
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
  }
});