import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ScreenOne, ScreenTwo, ScreenThree, ScreenFour } from '../Components/Screens_Task42'; // CHANGED
import { colors, styles } from '../Styles/styles';

const Tab = createBottomTabNavigator();

const appTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.card,
    primary: colors.primary,
  },
};

const TAB_NUMBERS = { One: '1', Two: '2', Three: '3', Four: '4' };

const TabIcon = ({ routeName, color, focused }) => (
  <View
    style={[
      styles.tabIconCircle,
      { borderColor: color, backgroundColor: focused ? color : 'transparent' },
    ]}
  >
    <Text style={[styles.tabIconText, { color: focused ? colors.white : color }]}>
      {TAB_NUMBERS[routeName]}
    </Text>
  </View>
);

const Task42 = () => {
  return (
    <NavigationContainer theme={appTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          lazy: false,
          animation: 'fade',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon routeName={route.name} color={color} focused={focused} />
          ),
        })}
      >
        <Tab.Screen name="One" component={ScreenOne} />
        <Tab.Screen name="Two" component={ScreenTwo} />
        <Tab.Screen name="Three" component={ScreenThree} />
        <Tab.Screen name="Four" component={ScreenFour} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default Task42;