import React, { useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';

const IP_URL = 'https://api.ipify.org?format=json';

const Task26 = () => {
  const [ip, setIp] = useState('');
  const [isBlocking, setIsBlocking] = useState(false);

  const getIpNonBlocking = () => {
    setIp('Loading...');

    fetch(IP_URL)
      .then((response) => response.json())
      .then((data) => setIp(data.ip))
      .catch(() => setIp('Error getting IP'));
  };

  const getIpBlocking = async () => {
    setIsBlocking(true);

    try {
      const response = await fetch(IP_URL);
      const data = await response.json();
      setIp(data.ip);
    } catch (error) {
      setIp('Error getting IP');
    } finally {
      setIsBlocking(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.ipText}>{ip === '' ? 'Press a button' : ip}</Text>

      <MyFunctionalComponent_Task16
        onPress={getIpNonBlocking}
        title={<Text>Get IP (non-blocking)</Text>}
      />

      <MyFunctionalComponent_Task16
        onPress={getIpBlocking}
        title={<Text>Get IP (blocking)</Text>}
      />

      {isBlocking && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="#6C63FF" />
          <Text style={styles.overlayText}>Please wait...</Text>
        </View>
      )}
    </View>
  );
};

export default Task26;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1E2E',
  },
  ipText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  overlayText: { color: '#fff', fontSize: 16, marginTop: 12 },
});