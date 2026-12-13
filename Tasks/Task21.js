import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task21';

const Task21 = () => {
  const [showPage, setShowPage] = useState(false);

  const togglePage = () => {
    setShowPage(!showPage);
  };

  return (
    <View style={styles.container}>
      <MyFunctionalComponent_Task16
        onPress={togglePage}
        title={<Text>{showPage ? 'Hide' : 'Show'}</Text>}
      />

      {showPage && <MyFunctionPage />}
    </View>
  );
};

export default Task21;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1F1E2E',
  },
});