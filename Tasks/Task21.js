import React, { useState } from 'react';
import { View, Text } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import MyFunctionPage from '../Components/MyFunctionalComponent_Task21';
import { styles } from '../Styles/styles';

const Task21 = () => {
  const [showPage, setShowPage] = useState(false);

  const togglePage = () => {
    setShowPage(!showPage);
  };

  return (
    <View style={styles.screen}>
      <MyFunctionalComponent_Task16
        onPress={togglePage}
        title={<Text>{showPage ? 'Hide' : 'Show'}</Text>}
      />

      {showPage && <MyFunctionPage />}
    </View>
  );
};

export default Task21;
