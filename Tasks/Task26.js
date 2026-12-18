import React, { useState } from 'react';
import { View, Text } from 'react-native';
import IpNonBlocking from '../Components/IpNonBlocking_Task26';
import IpBlocking from '../Components/IpBlocking_Task26';
import { styles } from '../Styles/styles';

const Task26 = () => {
  const [ip, setIp] = useState('');

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>{ip === '' ? 'Press a button' : ip}</Text>

      <IpNonBlocking onResult={setIp} />
      <IpBlocking onResult={setIp} />
    </View>
  );
};

export default Task26;
