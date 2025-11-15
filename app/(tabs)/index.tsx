import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from '../../assets/styles/my_styles';

export default function IndexScreen() {
  const [joke, setJoke] = useState("")
  const [picture, setPicture] = useState<any>(null)
  const [isPosting, setIsPosting] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")


  const fetchJoke = async () => {
    try {
    const response = await fetch(
      `https://cs-webapps.bu.edu/bmoges18/dadjokes/api/random/`
    );
    const data = await response.json()
    console.log("Joke API response" + data)
    setJoke(data[0])
    setIsLoading(false);
    } catch(error) {
      console.error("Error fetching data:" + error)
      setError("Failed to fetch post list")
    }
  };

  const fetchPicture = async () => {
    try {
    const response = await fetch(
      `https://cs-webapps.bu.edu/bmoges18/dadjokes/api/random_picture/`
    );
    const data = await response.json()
    console.log("Picture API response", data)
    // setPicture(data[0]);
    setPicture(data[0]);
    console.log(picture);
    setIsLoading(false);
    } catch(error) {
      console.error("Error fetching data:" + error)
      setError("Failed to fetch post list")
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      await fetchPicture();
      await fetchJoke();
      setIsLoading(false);
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="0000ff"/>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.card}>
      <Text style={styles.titleText}>Random Dad Joke!</Text>
      <View style={styles.separator} />

      <Image
  source={{ uri: picture.image_url }}
  style={{ width: 300, height: 300 }}
/>

      <Text style={styles.bodyText}>{joke.text}</Text>
      <Text style={styles.bodyText}>{joke.name}</Text>
    </SafeAreaView>
  );
}

//POST Method

// const addPost = async () => {
//   setIsPosting(true) 
//   try{

//   const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
//     method: 'post',
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       title: postTitle,
//       body: postBody
//     })
//   })
//   const newPost = await response.json();
//   setPostList([newPost, ...postList]); 
//   setPostTitle("");
//   setPostBody("");
//   setIsPosting(false);
//   setError("")
// } catch(error) {
//   console.error("Error adding new post:" + error)
//   setError("Failed to add new post")
// }
// }

// useEffect(() => {
//   fetchData();
// }, []);
