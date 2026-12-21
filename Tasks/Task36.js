import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { styles } from '../Styles/styles';

function generateRandomWord(length) {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

const Task36 = () => {
  const items = useMemo(
    () =>
      Array.from({ length: 100 }, (_, index) => ({
        id: index + 1,
        word: generateRandomWord(3 + Math.floor(Math.random() * 8)),
      })),
    [],
  );

  return (
    <View style={styles.page}>
      <Text style={styles.heading}>100 Random Words</Text>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item) => (
          <Text key={item.id} style={styles.listRow}>
            <Text style={styles.rowNumber}>{item.id}. </Text>
            {item.word}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

export default Task36;