import { useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const cards = [
    { id: 1, label: "Água", image: require("../assets/images/agua.png"), color: "#00BFFF" },
    { id: 2, label: "Comida", image: require("../assets/images/comida.png"), color: "#FFA500" },
    { id: 3, label: "Brincar", image: require("../assets/images/brincar.png"), color: "#FF69B4" },
    { id: 4, label: "Banho", image: require("../assets/images/banho.png"), color: "#87CEEB" },
    { id: 5, label: "Dormir", image: require("../assets/images/dormir.png"), color: "#9370DB" },
    { id: 6, label: "Assistir", image: require("../assets/images/assistir.png"), color: "#32CD32" },
  ];

  const falarSempre = (texto: string) => {
    Speech.stop();           // para não sobrepor fala
    Speech.speak(texto, {
      language: "pt-BR",
      pitch: 1,
      rate: 0.9,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>O que você quer fazer?</Text>

      <View style={styles.grid}>
        {cards.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => {
              falarSempre(item.label);
              router.push({
                pathname: "/categoria/[nome]",
                params: { 
                  nome: item.label, 
                  icon: item.image
                },
              });

            }}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.text}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: "center",justifyContent: "center", padding: 40, backgroundColor: "#f5f5f5" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20, color: "#333", },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  card: {
    width: 130, height: 150,
    borderRadius: 20,
    margin: 10,
    alignItems: "center",
    justifyContent: "center",
     shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  image: { width: 100, height: 100, marginBottom: 10 },
  text: { fontSize: 20, color: "#fff", fontWeight: "bold" },
  
});
