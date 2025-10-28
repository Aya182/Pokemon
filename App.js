import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import axios from "axios";

export default function App() {
  const [filmes, setFilmes] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://swapi.info/api/films")
      .then((response) => {
        setFilmes(response.data);
      })
      .catch((error) => {
        console.error("Erro ao buscar filmes:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!filmes) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>não foi possivel carregar</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, marginTop: 50, padding: 10,alignItems:"center" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        Filmes de Star Wars:
      </Text>
      <FlatList
        data={filmes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 16, marginBottom: 5 }}>{item.title}</Text>
        )}
      />
    </View>
  );
}
