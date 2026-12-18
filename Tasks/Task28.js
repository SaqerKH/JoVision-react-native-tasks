import React from 'react';
import { View, Text, Image, FlatList, Pressable, Alert } from 'react-native';
import { styles } from '../Styles/styles';

const images = [
  { id: '1', source: require('../Resource/image1.jpg') },
  { id: '2', source: require('../Resource/image2.jpg') },
  { id: '3', source: require('../Resource/image3.jpg') },
  { id: '4', source: require('../Resource/image4.jpg') },
  { id: '5', source: require('../Resource/image5.jpg') },
  { id: '6', source: require('../Resource/image6.jpg') },
  { id: '7', source: require('../Resource/image7.jpg') },
  { id: '8', source: require('../Resource/image8.jpg') },
  { id: '9', source: require('../Resource/image9.jpg') },
  { id: '10', source: require('../Resource/image10.jpg') },
];

const Task28 = () => {
  const showSelected = (index) => {
    Alert.alert('Image selected', `You have selected image : ${index}`);
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Tap an image</Text>

      <FlatList
        data={images}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => showSelected(index)}
            style={({ pressed }) => [ pressed && styles.pressed]}
          >
            <Image source= {item.source}  style={styles.listImage} resizeMode='cover' />
          </Pressable>
        )}
      />
    </View>
  );
};

export default Task28;
