import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16.js'

export default function Task16() {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <View style={styles.container}>
      <MyFunctionalComponent_Task16
        onPress={() => setIsVisible(!isVisible)}
        title={isVisible && <Text style={styles.buttonText}>Hide</Text> || !isVisible && <Text style={styles.buttonText}>Show</Text>}
       />

      {isVisible && <Text style={styles.name}>Saqer</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1E2E',
  },
  name: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});