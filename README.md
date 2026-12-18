# Weather App (api-windy)

A React Native weather app built with Expo that shows the current weather, next-hour precipitation and a 7-day forecast for Marrakech using the OpenWeatherMap API.

## Features

- Current conditions: city name, temperature in °C, weather description, humidity, wind speed and pressure
- Next-hour precipitation in 5-minute intervals (from the One Call API minutely data), with a fallback message when no data is available
- Horizontal 7-day forecast with weather icons, daily temperature and rain amount, with today highlighted
- Pull-to-refresh and automatic refresh every 5 minutes
- Loading indicator and error message when the weather data cannot be fetched
- React Navigation native stack with a "Weather Info" screen

## Tech Stack

- React Native 0.76 with Expo SDK 52
- React 18.3
- React Navigation 7 (native stack)
- OpenWeatherMap API (Current Weather and One Call)
- Axios (installed; requests currently use `fetch`)

## Project Structure

```
.
├── App.js                       # Navigation and the weather screen (data fetching, refresh)
├── config.js                    # API key and base URL
├── index.js                     # Expo entry point
└── components/
    ├── WeatherDisplay.js        # Current weather card
    ├── WeatherHourly.js         # Next-hour precipitation (5-minute intervals)
    └── WeatherForecast.js       # 7-day forecast
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go on a phone, or an Android emulator / iOS simulator
- An OpenWeatherMap API key (the forecast and minutely sections require access to the One Call API)

### Configuration

Copy `.env.example` to `.env` and put your own OpenWeatherMap API key in it:

```bash
EXPO_PUBLIC_OPENWEATHER_API_KEY=your_key
```

`config.js` reads it from there, and `.env` is ignored by git. Restart `npx expo start` after changing it.

To show another city, change the `q=Marrakech` query in `fetchWeather` in `App.js`.

### Install and run

```bash
npm install
npm start
```

Then scan the QR code with Expo Go, or use one of the platform scripts:

```bash
npm run android
npm run ios
npm run web
```

## Usage

Open the app to see the current weather. Pull down on the screen to refresh manually; the data also refreshes automatically every 5 minutes.
