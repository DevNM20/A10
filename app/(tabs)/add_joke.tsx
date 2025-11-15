/*fr3*/

import { useEffect, useState } from "react";
import { Text, View, ActivityIndicator, Button, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../../assets/styles/my_styles';

export default function AddJokeScreen() {

  const [jokeText, setJokeText] = useState("");
  const [jokeName, setJokeName] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const addJoke = async () => {
    setIsPosting(true);
    setError("");
    setSuccess("");

    try {
      console.log("➡️ Sending POST to Django...");
      console.log("Joke:", jokeText);
      console.log("Contributor:", jokeName);

      const response = await fetch(
        "https://cs-webapps.bu.edu/bmoges18/dadjokes/api/jokes/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: jokeText,
            name: jokeName,
          }),
        }
      );
      setJokeText("");
      setJokeName("");
      setIsPosting(false);
      setError("");
      setSuccess("Joke submitted successfully!");

    } catch (error) {
      console.error("Error adding joke:", error);
      setError("Failed to add joke");
      setIsPosting(false);
    }
  };


  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
        <View style={styles.successContainer}>
          <Text style={styles.successText}>{success}</Text>
        </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter joke text"
          value={jokeText}
          onChangeText={setJokeText}
        />
        <TextInput
          style={styles.input}
          placeholder="Contributor name"
          value={jokeName}
          onChangeText={setJokeName}
        />

        <Button
          title={isPosting ? "Submitting..." : "Submit Joke"}
          onPress={addJoke}
          disabled={isPosting}
        />

      </View>

      {isPosting && (
        <View style={{ marginTop: 20 }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}

    </SafeAreaView>
  );
}
