import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { styles } from '../Styles/styles';

const ImageCard = ({ source, onPress, onRemove }) => {
  return (
    <View>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [pressed && styles.pressed]}
      >
        <Image source={source} style={styles.listImage} resizeMode="cover" />
      </Pressable>

      <Pressable onPress={onRemove} style={styles.deleteButton} hitSlop={10}>
        <Text style={styles.deleteText}>✕</Text>
      </Pressable>
    </View>
  );
};

export default ImageCard;