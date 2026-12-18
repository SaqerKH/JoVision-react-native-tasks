import React, { Component } from 'react';
import { View, Text } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import MyClassComponent_Task19 from '../Components/MyClassComponent_Task19';
import { styles } from '../Styles/styles';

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
      <View style={styles.screen}>
        <MyFunctionalComponent_Task16
          onPress={this.handleShow}
          title=<Text style={styles.buttonText}>Show</Text>
         />

        {this.state.showPage && <MyClassComponent_Task19 />}
      </View>
    );
  }
}
