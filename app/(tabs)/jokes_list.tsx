import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../../assets/styles/my_styles';

export default function JokeListScreen() {
  const [jokes, setJokes] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [refresh, setRefresh] = useState(false)


  const fetchJokes = async () => {
    try {
    const response = await fetch(
      `https://cs-webapps.bu.edu/bmoges18/dadjokes/api/jokes/`
    );
    const data = await response.json()
    console.log("Joke API response" + data)
    setJokes(data)
    setIsLoading(false);
    setRefresh(!refresh);
    } catch(error) {
      console.error("Error fetching data:" + error)
      setError("Failed to fetch post list")
    }
  };

  useEffect(() => {
    fetchJokes();
  }, [refresh]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="0000ff"/>
      </SafeAreaView>
    )
  }
  return (

      <SafeAreaView style={styles.card}>
        <Text style={styles.titleText}>All Dad Jokes!</Text>
        <FlatList 
          data={jokes}
          renderItem={({ item }) => { 
            return (
              <View style={styles.card}>
                <Text style={styles.titleText}>{item.text}</Text>
                <Text style={styles.bodyText}>{item.name}</Text>
              </View>
            )
          }} 
          ItemSeparatorComponent={() => (
            <View
              style={{
                height: 16,
              }}
              />
          )}
          ListEmptyComponent={<Text>No Posts Found</Text>}
          ListHeaderComponent={<Text style={styles.headerText}>Post List</Text>}
          ListFooterComponent={
            <Text style={styles.footerText}>End of List</Text>
          }
          />
      </SafeAreaView>
  )
}