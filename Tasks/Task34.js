import React, { useState } from 'react';
import { View, Text } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import Clock from '../Components/Clock_Task34';
import { styles } from '../Styles/styles';

const Task34 = () => {
  const [showClock, setShowClock] = useState(true);

  return (
    <View style={styles.screen}>
      <MyFunctionalComponent_Task16
        onPress={() => setShowClock(!showClock)}
        title={<Text>{showClock ? 'Hide clock' : 'Show clock'}</Text>}
      />

      {showClock && <Clock />}
    </View>
  );
};

export default Task34;