import React, { Component } from 'react';
import { View, Text } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16'
import MyClassPage from '../Components/MyClassComponent_Task20';
import { styles } from '../Styles/styles';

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
      <View style={styles.screen}>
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
