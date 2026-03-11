import { COLORS } from "@/constants/colors";
import { FAVORITES_KEY } from "@/constants/keys";
import { Film } from "@/types/interfaces";
import Ionicons from "@expo/vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const FilmPage = () => {
  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const fetchFilm = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://swapi.dev/api/films/${id}`);
        const data = await response.json();

        setFilm(data);
        checkFavoriteStatus(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilm();
  }, [id]);

  const checkFavoriteStatus = async (film: Film) => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);

      if (favorites) {
        const favoriteFilms = JSON.parse(favorites) as Film[];
        setIsFavorite(() =>
          favoriteFilms.some((f) => f.episode_id === film.episode_id),
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
      let favoriteFilms = favorites ? JSON.parse(favorites) : [];

      if (isFavorite) {
        favoriteFilms = favoriteFilms.filter(
          (f: Film) => f.episode_id !== film?.episode_id,
        );
      } else {
        favoriteFilms.push(film);
      }
      setIsFavorite((fav) => !fav);

      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteFilms));
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.detail}>Loading...</Text>
      </View>
    );
  }

  if (!film) {
    return (
      <View style={styles.container}>
        <Text style={styles.detail}>Film not found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <Stack.Screen
        options={{
          headerRight: () => (
            <TouchableOpacity onPress={toggleFavorite}>
              <Ionicons
                name={isFavorite ? "star" : "star-outline"}
                size={25}
                color={COLORS.text}
              />
            </TouchableOpacity>
          ),
        }}
      />
      <Text style={styles.title}>{film?.title}</Text>
      <Text style={styles.detail}>Episode: {film.episode_id}</Text>
      <Text style={styles.detail}>Director: {film.director}</Text>
      <Text style={styles.detail}>Producer: {film.producer}</Text>
      <Text style={styles.detail}>Release Date: {film.release_date}</Text>
      <Text style={styles.crawl}>{film.opening_crawl}</Text>
    </ScrollView>
  );
};

export default FilmPage;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.containerBackground,
    padding: 16,
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    color: COLORS.text,
    marginBottom: 16,
    fontWeight: "bold",
  },
  detail: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 8,
  },
  crawl: {
    fontSize: 16,
    marginTop: 16,
    color: COLORS.text,
    fontStyle: "italic",
  },
});
