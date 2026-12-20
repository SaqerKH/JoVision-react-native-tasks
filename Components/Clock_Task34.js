import React from 'react';
import { View, Text } from 'react-native';
import useCurrentTime from '../Hooks/useCurrentTime';
import { styles } from '../Styles/styles';

const Clock = () => {
  const { time, date } = useCurrentTime();

  return (
    <View style={styles.card}>
      <Text style={styles.clockTime}>{time}</Text>
      <Text style={styles.cardSubtitle}>{date}</Text>
    </View>
  );
};

export default Clock;