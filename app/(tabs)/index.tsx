import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [input, setInput] = useState('');
  const [displayed, setDisplayed] = useState<string | null>(null);

  function handleShow() {
    setDisplayed(input.trim() === '' ? 'Chưa có nội dung' : input);
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">App Hiển Thị Nội Dung</ThemedText>
      </ThemedView>
      <ThemedView style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung…"
          value={input}
          onChangeText={setInput}
          returnKeyType="done"
        />
        <Button title="Hiện nội dung" onPress={handleShow} />
        {displayed !== null && (
          <ThemedText style={styles.displayText} type="default">
            {displayed}
          </ThemedText>
        )}
      </ThemedView>
      <View style={styles.appNameContainer}>
        <ThemedText style={styles.appName}>App Hiển Thị Nội Dung</ThemedText>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputContainer: {
    gap: 8,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
  displayText: {
    fontSize: 16,
    color: '#000',
    marginTop: 6,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  appNameContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  appName: {
    fontSize: 12,
    opacity: 0.7,
  },
});
