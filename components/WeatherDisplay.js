import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const WeatherDisplay = ({ weatherData }) => {
  if (!weatherData) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{weatherData.name}</Text>
      <Text style={styles.temperature}>
        {Math.round(weatherData.main?.temp)}°C
      </Text>
      <Text style={styles.description}>
        {weatherData.weather?.[0]?.description}
      </Text>
      <View style={styles.detailsContainer}>
        <Text style={styles.details}>
          Humidity: {weatherData.main?.humidity}%
        </Text>
        <Text style={styles.details}>
          Wind: {weatherData.wind?.speed} m/s
        </Text>
        <Text style={styles.details}>
          Pressure: {weatherData.main?.pressure} hPa
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 18,
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  detailsContainer: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
  },
  details: {
    fontSize: 16,
    marginVertical: 5,
  },
});

export default WeatherDisplay;