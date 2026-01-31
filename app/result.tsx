import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

let highestScore = 0;

export default function ResultScreen() {
  const router = useRouter();
  const { score } = useLocalSearchParams<{ score: string }>();

  const currentScore = Number(score);
  const [highScore, setHighScore] = useState(highestScore);

  useEffect(() => {
    if (currentScore > highestScore) {
      highestScore = currentScore;
      setHighScore(currentScore);
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Completed 🎉</Text>
      <Text>Your Score: {currentScore}</Text>
      <Text>Highest Score: {highScore}</Text>

      <Button title="Back to Home" onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
});
