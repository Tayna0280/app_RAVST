import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as Speech from "expo-speech";
import * as React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const cards = [
    "Olá! Seja bem-vindo!",
    "Hoje o dia está lindo!",
    "React Native é demais!",
    "Aprender é divertido!",
    "Você está mandando bem!",
    "Vamos continuar juntos!",
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Escolha um Card 👇</Text>
      {cards.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("CardScreen", { text: item })}
        >
          <Text style={styles.cardText}>{item}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function CardScreen({ route, navigation }) {
  const { text } = route.params;

  React.useEffect(() => {
    Speech.speak(text, {
      language: "pt-BR",
      rate: 0.9,
      pitch: 1.1,
      onDone: () => navigation.navigate("NextScreen"),
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔊 Falando...</Text>
      <Text style={[styles.cardText, { color: "#333", textAlign: "center" }]}>{text}</Text>
    </View>
  );
}

function NextScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Chegamos à próxima página!</Text>
      <Text style={{ fontSize: 18, marginTop: 10 }}>Clique “voltar” para escolher outro card.</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: "Início" }} />
        <Stack.Screen name="CardScreen" component={CardScreen} options={{ title: "Falando" }} />
        <Stack.Screen name="NextScreen" component={NextScreen} options={{ title: "Próxima" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#4a90e2",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  cardText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
