import React, { useState } from 'react';
import { View, Text } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16.js'
import { styles } from '../Styles/styles';

export default function Task16() {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <View style={styles.screen}>
      <MyFunctionalComponent_Task16
        onPress={() => setIsVisible(!isVisible)}
        title={isVisible && <Text style={styles.buttonText}>Hide</Text> || !isVisible && <Text style={styles.buttonText}>Show</Text>}
       />

      {isVisible && <Text style={styles.heading}>Saqer</Text>}
    </View>
  );
}
