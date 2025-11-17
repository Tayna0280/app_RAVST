import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CategoriaScreen() {
  const { nome } = useLocalSearchParams();
  const categoria = Array.isArray(nome) ? nome[0] : nome ?? "";
  const router = useRouter();

  // Subcategorias personalizáveis
  const opcoes: any = {
    "Água": ["Quero água", "Copo", "Garrafa"],
    "Comida": ["Arroz", "Fruta", "Biscoito", "Suco"],
    "Brincar": ["Bola", "Desenhar", "Boneco"],
    "Banho": ["Banho quente", "Banho frio", "Toalha"],
    "Dormir": ["Quero dormir", "Quero deitar", "Cobertor"],
    "Assistir": ["Desenho", "Filme", "YouTube"],
  };

  const lista: string[]  = opcoes[categoria] || ["Opção 1", "Opção 2"];

  const falarSempre = (texto: string) => {
    Speech.stop();
    Speech.speak(texto, { language: "pt-BR", rate: 0.9 });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{nome}</Text>

      {lista.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => {
            falarSempre(item);
            router.push(`/speak/${String(item)}`);
          }}
        >
          <Text style={styles.buttonText}>{item}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.voltar} onPress={() => router.back()}>
        <Text style={styles.voltarText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center" },
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 20 },
  button: {
    backgroundColor: "#4e9bde",
    padding: 20,
    width: "100%",
    borderRadius: 15,
    marginVertical: 10,
  },
  buttonText: { color: "#fff", fontSize: 22, textAlign: "center" },
  voltar: { marginTop: 20 },
  voltarText: { fontSize: 20, color: "blue" },
});
