import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import MyFunctionalComponent_Task16 from '../Components/MyFunctionalComponent_Task16';
import ImageCard from '../Components/ImageCard_Task30';
import { styles, ITEM_WIDTH, SPACING } from '../Styles/styles';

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

const Task31 = () => {
  const listRef = useRef(null);
  const copyCounter = useRef(0); // Task 31 (NEW): counts copies, so every copy gets a unique id
  const [imageList, setImageList] = useState(images);
  const [modalVisible, setModalVisible] = useState(false);
  const [inputIndex, setInputIndex] = useState('');

  const showSelected = (index) => {
    Alert.alert('Image selected', `You have selected image : ${index}`);
  };

  // Task 30: remove one image
  const removeImage = (id) => {
    setImageList(imageList.filter((item) => item.id !== id));
  };

  const confirmRemove = (id, index) => {
    Alert.alert('Remove image', `Remove image ${index} from the list?`, [
      { text: 'Cancel' },
      { text: 'Remove', onPress: () => removeImage(id) },
    ]);
  };

  // Task 31 (NEW): insert a copy right after the pressed image (at index + 1)
  const duplicateImage = (id) => {
    copyCounter.current += 1;
    const newId = `copy-${copyCounter.current}`; // guaranteed unique: the counter never repeats

    setImageList((prevList) => {
      const index = prevList.findIndex((item) => item.id === id);
      if (index === -1) return prevList; // item no longer exists: change nothing

      const copy = { ...prevList[index], id: newId }; // same picture, new id

      return [
        ...prevList.slice(0, index + 1), // everything up to and including the pressed item
        copy,                            // the new copy at index + 1
        ...prevList.slice(index + 1),    // everything that was after it
      ];
    });
  };

  const openModal = () => {
    setInputIndex('');
    setModalVisible(true);
  };

  const submitIndex = () => {
    const index = Number(inputIndex);

    if (inputIndex === '' || !Number.isInteger(index) || index < 0 || index >= imageList.length) {
      Alert.alert('Invalid index', `Please enter a number from 0 to ${imageList.length - 1}`);
      return;
    }

    setModalVisible(false);
    listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Tap an image</Text>

      <FlatList
        ref={listRef}
        data={imageList}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.mutedText}>No images left</Text>}
        getItemLayout={(data, index) => ({
          length: ITEM_WIDTH,
          offset: (ITEM_WIDTH + SPACING) * index,
          index,
        })}
        renderItem={({ item, index }) => (
          <ImageCard
            source={item.source}
            onPress={() => showSelected(index)}
            onRemove={() => confirmRemove(item.id, index)}
            onDuplicate={() => duplicateImage(item.id)} // Task 31 (NEW)
          />
        )}
      />

      <View>
        <MyFunctionalComponent_Task16
          onPress={openModal}
          title={<Text>Go to image</Text>}
        />
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Go to image</Text>
            <Text style={styles.cardSubtitle}>
              Enter an index from 0 to {imageList.length - 1}:
            </Text>

            <TextInput
              style={styles.input}
              value={inputIndex}
              onChangeText={setInputIndex}
              keyboardType="number-pad"
              placeholder="e.g. 5"
              placeholderTextColor="#ffffff66"
              autoFocus
              onSubmitEditing={submitIndex}
            />

            <View style={styles.row}>
              <Pressable onPress={() => setModalVisible(false)}>
                <Text style={styles.linkText}>Cancel</Text>
              </Pressable>

              <MyFunctionalComponent_Task16
                onPress={submitIndex}
                title={<Text>Go</Text>}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Task31;