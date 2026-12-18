import React, { useState } from 'react';
import { View, Text, ActivityIndicator, Modal } from 'react-native';
import MyFunctionalComponent_Task16 from './MyFunctionalComponent_Task16';
import { styles } from '../Styles/styles';

const IP_URL = 'https://api.ipify.org?format=json';

const IpBlocking = ({ onResult }) => {
  const [isBlocking, setIsBlocking] = useState(false);

  const getIp = async () => {
    setIsBlocking(true);

    try {
      const response = await fetch(IP_URL);
      const data = await response.json();
      onResult(data.ip);
    } catch (error) {
      onResult('Error getting IP');
    } finally {
      setIsBlocking(false);
    }
  };

  return (
    <>
      <MyFunctionalComponent_Task16
        onPress={getIp}
        title={<Text>Get IP (blocking)</Text>}
      />

      <Modal
        visible={isBlocking}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => {}}
      >
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="#6C63FF" />
          <Text style={styles.mutedText}>Please wait...</Text>
        </View>
      </Modal>
    </>
  );
};

export default IpBlocking;
