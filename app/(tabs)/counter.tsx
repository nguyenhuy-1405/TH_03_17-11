import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">App Đếm Số Lần Nhấn Nút</ThemedText>
      <ThemedText type="default" style={styles.countText}>
        Bạn đã nhấn: {count} lần
      </ThemedText>
      <View style={styles.buttonContainer}>
        <Button title="Nhấn tôi" onPress={() => setCount(count + 1)} />
        <Button title="Reset" onPress={() => setCount(0)} color="#ff6b6b" />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 16,
  },
  countText: {
    fontSize: 18,
    marginBottom: 12,
  },
  buttonContainer: {
    gap: 10,
    width: '100%',
    maxWidth: 200,
  },
});
