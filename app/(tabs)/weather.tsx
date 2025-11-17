import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, TextInput, View } from 'react-native';

interface WeatherData {
  temperature: number;
  windSpeed: number;
}

export default function WeatherScreen() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);

  async function fetchWeather() {
    if (city.trim() === '') {
      setError('Vui lòng nhập tên thành phố');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // Gọi Geocoding API để lấy tọa độ
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError('Không tìm thấy thành phố');
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // Gọi Weather API
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      const current = weatherData.current;
      setWeather({
        temperature: current.temperature_2m,
        windSpeed: current.wind_speed_10m,
      });
    } catch (err) {
      setError('Lỗi khi lấy dữ liệu thời tiết');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">App Thời Tiết</ThemedText>

      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố…"
        value={city}
        onChangeText={setCity}
      />

      <Button title="Xem thời tiết" onPress={fetchWeather} disabled={loading} />

      {loading && <ActivityIndicator size="large" style={styles.loader} />}

      {error !== '' && <ThemedText style={styles.error}>{error}</ThemedText>}

      {weather && (
        <View style={styles.resultContainer}>
          <ThemedText style={styles.resultText}>
            Nhiệt độ: {weather.temperature}°C
          </ThemedText>
          <ThemedText style={styles.resultText}>
            Tốc độ gió: {weather.windSpeed} m/s
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    gap: 16,
    paddingTop: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
    fontSize: 16,
    width: '100%',
    backgroundColor: 'transparent',
  },
  loader: {
    marginTop: 16,
  },
  error: {
    color: '#ff6b6b',
    marginTop: 12,
    textAlign: 'center',
  },
  resultContainer: {
    marginTop: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    width: '100%',
    gap: 8,
  },
  resultText: {
    fontSize: 16,
  },
});
