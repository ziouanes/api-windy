import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View, Text, ActivityIndicator, RefreshControl, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import WeatherDisplay from './components/WeatherDisplay';
import WeatherForecast from './components/WeatherForecast';
import WeatherHourly from './components/WeatherHourly';
import { API_KEY, BASE_URL } from './config';

const WeatherScreen = () => {
  const [weather, setWeather] = React.useState(null);
  const [forecast, setForecast] = React.useState([]);
  const [minutely, setMinutely] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [refreshing, setRefreshing] = React.useState(false);

  const fetchWeather = async () => {
    try {
      setError(null);
      // Fetch current weather
      const response = await fetch(
        `${BASE_URL}/weather?q=Marrakech&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
        throw new Error('Weather data not available');
      }
      const data = await response.json();
      setWeather(data);
      // Fetch 7-day forecast and minutely (One Call API 3.0)
      if (data.coord) {
        const forecastRes = await fetch(
          `${BASE_URL}/onecall?lat=${data.coord.lat}&lon=${data.coord.lon}&exclude=current,hourly,alerts&appid=${API_KEY}&units=metric`
        );
        if (forecastRes.ok) {
          const forecastData = await forecastRes.json();
          setForecast(forecastData.daily.slice(0, 7));
          setMinutely(forecastData.minutely || []);
        }
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchWeather();
  }, []);

  React.useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 5 * 60 * 1000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {loading && !refreshing ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <>
          <WeatherDisplay weatherData={weather} />
          <WeatherHourly minutely={minutely} />
          <WeatherForecast forecast={forecast} />
        </>
      )}
      <StatusBar style="auto" />
    </ScrollView>
  );
};

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Weather" 
          component={WeatherScreen} 
          options={{ title: 'Weather Info' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 20,
  },
});
