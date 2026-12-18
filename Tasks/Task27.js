import React, { useState } from 'react';
import { View, Text, Image, Alert } from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import { styles } from '../Styles/styles';

const images = [
  require('../Resource/image1.jpg'),
  require('../Resource/image2.jpg'),
  require('../Resource/image3.jpg'),
];

const Task27 = () => {
  const [selected, setSelected] = useState(0);

  const chooseImage = () => {
    Alert.alert(
      'Choose an image',
      'Pick the number of the image you want to see:',
      [
        { text: '1', onPress: () => setSelected(0) },
        { text: '2', onPress: () => setSelected(1) },
        { text: '3', onPress: () => setSelected(2) },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={styles.screen}>
      <Image source={images[selected]} style={styles.imageLarge} resizeMode='center' />
      <Text style={styles.bodyText}>Image {selected + 1}</Text>

      <MyFunctionalComponent_Task16
        onPress={chooseImage}
        title={<Text>Choose image</Text>}
      />
    </View>
  );
};

export default Task27;
