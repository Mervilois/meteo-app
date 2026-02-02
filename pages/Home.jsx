import { s } from "./Home.style";
import { Alert, View } from "react-native";
import {
  requestForegroundPermissionsAsync,
  getCurrentPositionAsync,
} from "expo-location";
import { useEffect, useState } from "react";
import { MeteoApi } from "../api/meteo";
import { MeteoBasic } from "../components/MeteoBasic/MeteoBasic";
import { getWeatherInterpretation } from "../services/meteo-service";
import MeteoAdvanced from "../components/MeteoAdvanced/MeteoAdvanced";
import { useNavigation } from "@react-navigation/native";
import { Container } from "../components/Container/Container";
import { SearchBar } from "../components/SearchBar/SearchBar";

export function Home({}) {
  const [coords, setCoords] = useState();
  const [weather, setWeather] = useState();
  const [city, setCity] = useState();
  const nav = useNavigation();
  const currentWeather = weather?.current_weather;

  useEffect(() => {
    getUserCords();
  }, []);

  useEffect(() => {
    if (coords) {
      fetchWeather(coords);
      fetchCity(coords);
    }
  }, [coords]);

  async function getUserCords() {
    let { status } = await requestForegroundPermissionsAsync();
    if (status === "granted") {
      const location = await getCurrentPositionAsync();
      setCoords({
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
    } else {
      setCoords({ lat: "48.85", lng: "2.35" });
    }
  }

  async function fetchWeather(coordinate) {
    const weatherResponse = await MeteoApi.fetchWeaterFromCoords(coordinate);

    setWeather(weatherResponse);
  }

  async function fetchCity(coordinate) {
    const cityResponse = await MeteoApi.fetchCityFromCoords(coordinate);
    setCity(cityResponse);
  }

  async function fetchCoordsByCity(city) {
    try {
      const coords = await MeteoApi.fetchCoordsFromCity(city);
      setCoords(coords);
    } catch (error) {
      Alert.alert("Oups !", error);
    }
  }

  function goToForecastPage() {
    nav.navigate("Forecast", { city, ...weather.daily });
  }

  console.log(weather);

  return currentWeather ? (
    <Container>
      <View style={s.meteo_basic}>
        <MeteoBasic
          temperature={Math.round(currentWeather?.temperature)}
          city={city}
          interpretation={getWeatherInterpretation(currentWeather.weathercode)}
          onPress={goToForecastPage}
        />
      </View>
      <View style={s.searchbar}>
        <SearchBar onSubmit={fetchCoordsByCity} />
      </View>
      <View style={s.meteo_advanced}>
        <MeteoAdvanced
          wind={currentWeather.windspeed}
          dusk={weather.daily.sunrise[0].split("T")[1]}
          dawn={weather.daily.sunset[0].split("T")[1]}
        />
      </View>
    </Container>
  ) : null;
}
