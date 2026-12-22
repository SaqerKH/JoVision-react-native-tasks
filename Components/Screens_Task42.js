import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MyFunctionalComponent_Task16 from './MyFunctionalComponent_Task16';
import { styles } from '../Styles/styles';

const ROUTES = ['One', 'Two', 'Three', 'Four'];

const NumberScreen = ({ number }) => {
  const navigation = useNavigation();
  const currentRoute = ROUTES[number - 1];

  return (
    <View style={styles.screen}>
      <Text style={styles.clockTime}>Screen {number}</Text>

      {ROUTES.filter((routeName) => routeName !== currentRoute).map((routeName) => (
        <MyFunctionalComponent_Task16
          key={routeName}
          onPress={() => navigation.navigate(routeName)}
          title={<Text>Go to Screen {ROUTES.indexOf(routeName) + 1}</Text>}
        />
      ))}
    </View>
  );
};

export const ScreenOne = () => <NumberScreen number={1} />;
export const ScreenTwo = () => <NumberScreen number={2} />;
export const ScreenThree = () => <NumberScreen number={3} />;
export const ScreenFour = () => <NumberScreen number={4} />;