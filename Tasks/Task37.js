import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import { styles, colors } from '../Styles/styles';

function generateRandomWord(length) {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

const generateItems = () =>
  Array.from({ length: 100 }, (_, index) => ({
    id: index + 1,
    word: generateRandomWord(3 + Math.floor(Math.random() * 8)),
  }));

const Task37 = () => {
  const [items, setItems] = useState(generateItems);
  const [refreshing, setRefreshing] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    timerRef.current = setTimeout(() => {
      setItems(generateItems());
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View style={styles.page}>
      <Text style={styles.heading}>100 Random Words</Text>
      <Text style={styles.statusText}>Pull down to get new words</Text>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            progressBackgroundColor={colors.card}
            tintColor={colors.primary}
          />
        }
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

export default Task37;