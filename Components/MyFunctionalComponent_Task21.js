import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MyFunctionPage = () => {
  useEffect(() => {
    console.log('MyFunctionPage loaded');

    return () => {
      console.log('MyFunctionPage unloaded');
    };
  }, []);

  return (
    <View style={styles.page}>
      <Text style={styles.title}>My Function Page</Text>
      <Text style={styles.subtitle}>This is a custom functional component.</Text>
    </View>
  );
};

export default MyFunctionPage;

const styles = StyleSheet.create({
  page: {
    marginTop: 10,
    padding: 24,
    width: 300,
    borderRadius: 16,
    backgroundColor: '#2A2940',
    alignItems: 'center',
    boxShadow: '0 0 30px #6C63FF66',
  },
  title: { color: '#6C63FF', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#fff', fontSize: 16, marginTop: 8 },
});