import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import LabeledInput from '../Components/LabeledInput_Task35';
import { styles } from '../Styles/styles';

const STORAGE_KEY = 'task35-user-info';
const ONE_MINUTE = 60 * 1000;

const Task35 = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('Checking saved info...');

  useEffect(() => {
    const loadSavedInfo = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);

        if (jsonValue === null) {
          setStatus('No saved info found.');
          return;
        }

        const { name, age, country, timestamp } = JSON.parse(jsonValue);

        const savedTime = new Date(timestamp).getTime();
        const ageOfData = Date.now() - savedTime;

        if (ageOfData < ONE_MINUTE) {
          setName(name);
          setAge(age);
          setCountry(country);
          setStatus(`Loaded info saved ${Math.round(ageOfData / 1000)} seconds ago.`);
        } else {
          setStatus('Saved info is older than one minute, so it was not loaded.');
        }
      } catch (error) {
        console.log('Load error:', error);
        setStatus('Could not read saved info.');
      }
    };

    loadSavedInfo();
  }, []);

  const handleSubmit = async () => {
    const userInfo = {
      name,
      age,
      country,
      timestamp: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userInfo));
      setStatus(`Saved at ${new Date(userInfo.timestamp).toLocaleTimeString()}.`);
      Alert.alert('Saved', 'Your info was saved on this device.');
    } catch (error) {
      console.log('Save error:', error);
      Alert.alert('Error', 'Could not save your info. Please try again.');
    }
  };

  return (
    <View style={styles.screen}>
        <View style={styles.card}>
              <LabeledInput
                label="Name"
                value={name}
                onChangeText={setName}
                placeholder="e.g. Saqer"
              />

              <LabeledInput
                label="Age"
                value={age}
                onChangeText={setAge}
                placeholder="e.g. 22"
                keyboardType="number-pad"
              />

              <LabeledInput
                label="Country"
                value={country}
                onChangeText={setCountry}
                placeholder="e.g. Jordan"
              />

        <MyFunctionalComponent_Task16 onPress={handleSubmit} title={<Text>Submit</Text>} />

        <Text style={styles.statusText}>{status}</Text>
        </View>
    </View>
  );
};

export default Task35;