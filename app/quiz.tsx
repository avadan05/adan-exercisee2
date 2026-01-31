import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { questions } from "../questions";

export default function QuizScreen() {
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState(0);

  const question = questions[currentIndex];

  const handleAnswer = (choice: string) => {
    const updatedAnswers = {
      ...answers,
      [question.id]: choice,
    };
    setAnswers(updatedAnswers);

    let newScore = 0;
    questions.forEach((q) => {
      if (updatedAnswers[q.id] === q.answer) {
        newScore++;
      }
    });
    setScore(newScore);
  };

  const nextQuestion = () => {
    if (currentIndex === questions.length - 1) {
      router.push({
        pathname: "/result",
        params: { score },
      });
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>
        {currentIndex + 1}. {question.question}
      </Text>

      {Object.entries(question.choices).map(([key, value]) => (
        <TouchableOpacity
          key={key}
          style={[
            styles.choice,
            answers[question.id] === key && styles.selected,
          ]}
          onPress={() => handleAnswer(key)}
        >
          <Text>
            {key}. {value}
          </Text>
        </TouchableOpacity>
      ))}

      <View style={styles.buttons}>
        <TouchableOpacity onPress={prevQuestion} disabled={currentIndex === 0}>
          <Text style={styles.buttonText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={nextQuestion}>
          <Text style={styles.buttonText}>
            {currentIndex === questions.length - 1 ? "Finish" : "Next"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  question: {
    fontSize: 18,
    marginBottom: 15,
  },
  choice: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 5,
    marginVertical: 5,
  },
  selected: {
    backgroundColor: "#cce5ff",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    color: "blue",
  },
});
