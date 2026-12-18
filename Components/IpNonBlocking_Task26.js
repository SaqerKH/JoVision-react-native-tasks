import React from 'react';
import { Text } from 'react-native';
import MyFunctionalComponent_Task16 from './MyFunctionalComponent_Task16';

const IP_URL = 'https://api.ipify.org?format=json';

const IpNonBlocking = ({ onResult }) => {
  const getIp = () => {
    onResult('Loading...');

    fetch(IP_URL)
      .then((response) => response.json())
      .then((data) => onResult(data.ip))
      .catch(() => onResult('Error getting IP'));
  };

  return (
    <MyFunctionalComponent_Task16
      onPress={getIp}
      title={<Text>Get IP (non-blocking)</Text>}
    />
  );
};

export default IpNonBlocking;