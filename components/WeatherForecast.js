import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';

const WeatherForecast = ({ forecast }) => {
  if (!forecast || !forecast.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>7-Day Forecast</Text>
      <FlatList
        data={forecast}
        keyExtractor={item => item.dt.toString()}
        renderItem={({ item, index }) => (
          <View style={[styles.dayCard, index === 0 && styles.todayCard]}>
            <Text style={styles.dayName}>
              {new Date(item.dt * 1000).toLocaleDateString(undefined, { weekday: 'short' })}
            </Text>
            <Image
              style={styles.icon}
              source={{ uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png` }}
            />
            <Text style={styles.temp}>{Math.round(item.temp.day)}°C</Text>
            <Text style={styles.rain}>
              {item.rain ? `${item.rain} mm` : '0 mm'}
            </Text>
          </View>
        )}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  dayCard: {
    backgroundColor: '#f0f0f0',
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 6,
    alignItems: 'center',
    minWidth: 90,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  todayCard: {
    backgroundColor: '#d0e8ff',
    borderWidth: 1,
    borderColor: '#2196f3',
  },
  dayName: {
    fontWeight: 'bold',
    marginBottom: 4,
    fontSize: 15,
    color: '#333',
  },
  icon: {
    width: 48,
    height: 48,
    marginBottom: 2,
  },
  temp: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  rain: {
    fontSize: 13,
    color: '#0077be',
    marginTop: 2,
  },
});

export default WeatherForecast;
