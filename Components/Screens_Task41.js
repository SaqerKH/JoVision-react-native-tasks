import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../Styles/styles';

const NumberScreen = ({ number }) => (
  <View style={styles.screen}>
    <Text style={styles.clockTime}>Screen {number}</Text>
  </View>
);

export const ScreenOne = () => <NumberScreen number={1} />;
export const ScreenTwo = () => <NumberScreen number={2} />;
export const ScreenThree = () => <NumberScreen number={3} />;
export const ScreenFour = () => <NumberScreen number={4} />;