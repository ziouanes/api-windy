import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const WeatherHourly = ({ minutely }) => {
  if (!minutely || !minutely.length) return (
    <View style={styles.container}>
      <Text style={{textAlign: 'center', color: 'gray'}}>No 5-minute interval data available for this location.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Next Hour (5-min Intervals)</Text>
      <FlatList
        data={minutely.filter((_, idx) => idx % 5 === 0)}
        keyExtractor={item => item.dt.toString()}
        horizontal
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.time}>
              {new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Text style={styles.precip}>{item.precipitation} mm</Text>
          </View>
        )}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,
    alignItems: 'center',
    minWidth: 70,
  },
  time: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  precip: {
    fontSize: 14,
    color: '#1976d2',
  },
});

export default WeatherHourly;
