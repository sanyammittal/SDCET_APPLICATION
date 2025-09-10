import React from 'react';
import { FlatList, Text, StyleSheet } from 'react-native';

const data = [
  { id: '1', title: 'Card A' },
  { id: '2', title: 'Card B' },
  { id: '3', title: 'Card C' },
  { id: '4', title: 'Card D' },
  { id: '5', title: 'Card E' },
];

const Demo = () => {
  const renderItem = ({ item }) => (
    <Text style={styles.item}>{item.title}</Text>
  );

  return (
    <FlatList
      horizontal
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false} // Optional: hide the scroll indicator
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  item: {
    width: 150,
    height: 100,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 20,
    textAlign: 'center',
    lineHeight: 100,
  },
});

export default Demo;
