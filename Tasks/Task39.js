import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Provider } from 'react-redux';
import { store } from '../Store/store';
import TextKeeper from '../Components/TextKeeper_Task39';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import { styles } from '../Styles/styles';

const Task39 = () => {
  const [showKeeper, setShowKeeper] = useState(true);

  return (
    <Provider store={store}>
      <View style={styles.screen}>
        <MyFunctionalComponent_Task16
          onPress={() => setShowKeeper(!showKeeper)}
          title={<Text>{showKeeper ? 'Hide' : 'Show'}</Text>}
        />

        {showKeeper && <TextKeeper />}
      </View>
    </Provider>
  );
};

export default Task39;