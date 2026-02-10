import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function TaskItem({ text, onDelete }) {
  return (
    <View style={styles.item}>
      <Text>{text}</Text>
      <Button title="Delete" onPress={onDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  }
});

