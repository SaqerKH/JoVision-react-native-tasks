import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '../Store/store';
import TextKeeperClass from '../Components/TextKeeperClass_Task40';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import { styles } from '../Styles/styles';

export default class Task40 extends Component {
  state = { showKeeper: true };

  toggleKeeper = () => {
    this.setState({ showKeeper: !this.state.showKeeper });
  };

  render() {
    return (
      <Provider store={store}>
        <View style={styles.screen}>
          <MyFunctionalComponent_Task16
            onPress={this.toggleKeeper}
            title={<Text>{this.state.showKeeper ? 'Hide' : 'Show'}</Text>}
          />

          {this.state.showKeeper && <TextKeeperClass />}
        </View>
      </Provider>
    );
  }
}