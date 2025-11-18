import { useLocalSearchParams, useRouter } from "expo-router";
import * as Speech from "expo-speech";
import { useEffect } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { icons } from "../../assets/icons/imageMap";

export default function FalarScreen() {
  const { texto, icon } = useLocalSearchParams();
  const router = useRouter();

  const iconSource = icon ? icons[String(icon)] : null;

  const falarAgora = () => {
    Speech.stop();
    Speech.speak(String(texto), {
      language: "pt-BR",
      rate: 1.0,
    });
  };

    useEffect(() => {
      setTimeout(() => {
        falarAgora();
      }, 10); // pequeno delay
    }, [texto]);

  return (
    <View style={styles.container}>
      {iconSource && (
        <Image source={iconSource} style={styles.iconCategoria} />
      )}

      <Text style={styles.frase}>{texto}</Text>

      <TouchableOpacity style={styles.botao} onPress={falarAgora}>
        <Text style={styles.botaoTexto}>Falar de novo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.voltar} onPress={() => router.back()}>
        <Text style={styles.voltarTexto}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  frase: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#4e9bde",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  botaoTexto: { color: "#fff", fontSize: 22 },
  voltar: { padding: 10 },
  voltarTexto: { fontSize: 20, color: "blue" },
  iconCategoria: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
});
