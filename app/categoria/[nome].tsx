import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { icons } from "../../assets/icons/imageMap";

// Função para gerar cor aleatória
function corAleatoria() {
  const letras = "0123456789ABCDEF";
  let cor = "#";
  for (let i = 0; i < 6; i++) cor += letras[Math.floor(Math.random() * 16)];
  return cor;
}

export default function CategoriaScreen() {
  const { nome, icon } = useLocalSearchParams();
  const categoria = Array.isArray(nome) ? nome[0] : nome ?? "";
  const router = useRouter();
  const iconSource = icon ? icons[String(icon)] : null;

  // Agora cada item envia APENAS o nome do arquivo
  const opcoes: any = {
    "Água": [
      { texto: "Quero água", icon: "agua.png" },
      { texto: "Copo", icon: "copo.png" },
      { texto: "Garrafa", icon: "garrafa.png" },
    ],

    "Comida": [
      { texto: "Arroz e Feijão", icon: "arroz.png" },
      { texto: "Fruta", icon: "fruta.png" },
      { texto: "Bolacha", icon: "bolacha.png" },
      { texto: "Suco", icon: "suco.webp" },
    ],

    "Brincar": [
      { texto: "Bola", icon: "bola.png" },
      { texto: "Desenhar", icon: "desenhar.png" },
      { texto: "Boneco", icon: "boneco.png" },
    ],

    "Banho": [
      { texto: "Banho quente", icon: "banho.png" },
      { texto: "Banho frio", icon: "frio.png" },
      { texto: "Toalha", icon: "toalha.png" },
    ],

    "Dormir": [
      { texto: "Quero dormir", icon: "dormir.png" },
      { texto: "Quero deitar", icon: "cama.png" },
      { texto: "Cobertor", icon: "cobertor.png" },
    ],

    "Assistir": [
      { texto: "Desenho", icon: "desenho.png" },
      { texto: "Filme", icon: "filme.png" },
      { texto: "YouTube", icon: "youtube.png" },
    ],
  };

  const lista = opcoes[categoria] || [];

  const falarSempre = (texto: string) => {
    Speech.stop();
    Speech.speak(texto, { language: "pt-BR", rate: 1.0 });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{categoria}</Text>

      {lista.map((item: any, index: number) => {
        const cor = corAleatoria();

        return (
          <TouchableOpacity
            key={index}
            style={[styles.button, { backgroundColor: cor }]}
            onPress={() => {
              setTimeout(() => {
                router.push({
                  pathname: `/speak/[texto]`,
                  params: {
                    texto: item.texto,
                    icon: item.icon
                  }
                });
              })
            }}
          >
            <Image source={icons[item.icon]} style={styles.icon} />
            <Text style={styles.buttonText}>{item.texto}</Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity style={styles.voltar} onPress={() => router.back()}>
        {iconSource && (
          <Image source={iconSource} style={styles.voltarIcon} />
        )}
        <Text style={styles.voltarText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 40 ,justifyContent: "center"},
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 20 },
  button: {
    padding: 15,
    width: "100%",
    borderRadius: 15,
    marginVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    width: 80,
    height: 80,
    marginRight: 20,
  },
  buttonText: { color: "#fff", fontSize: 22 },
  voltar: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  voltarText: { fontSize: 20, color: "blue" },
  voltarIcon: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
});
