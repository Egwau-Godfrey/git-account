import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  Linking,
} from 'react-native'

interface GithubUser {
  id: string,
  login: string,
  avatar_url: string,
  html_url: string
}

interface GithubData {
  total_count: string,
  incomplete_results: boolean,
  items: GithubUser[],
}

export default function Home() {
  const [text, onChangeText] = useState('a');
  const [fetchedData, setFetchedData] = useState<GithubUser[]>([]);

  useEffect(() => {
    const timeout = setTimeout(() => searchUsers(text), 500);
    return () => clearTimeout(timeout);
  }, [text]);


  async function searchUsers(text: string) {
    try {
      const q = text.trim() || "a"
      const result = await fetch(`https://api.github.com/search/users?q=${q}&per_page=5`);

      const { items } = await result.json();

      console.log(JSON.stringify(items, null, 2));
      setFetchedData(items);

    } catch (e) {
      console.log(e);
    }
  }

  async function tileOnPress(login: string, url: string) {
    console.log(login)
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      alert("Don't know how to open url");
    }
  }

  const Card = ({ login, avatar_url, html_url }: GithubUser) => {
    return (
      <Pressable style={styles.card} onPress={() => tileOnPress(login, html_url)}>
        <Image
          source={{
            uri: avatar_url
          }}
          height={40}
          width={40}
        />
        <Text style={styles.cardTitle}>{login}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.homeView}>
      <TextInput
        style={styles.search}
        onChangeText={onChangeText}
        onSubmitEditing={() => searchUsers(text)}
        placeholder='Enter Username to Search'
      />

      <FlatList
        data={fetchedData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Card {...item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  homeView: {
    flex: 1,
  },
  search: {
    height: 40,
    borderWidth: 1,
    padding: 12,
    margin: 12,
    borderRadius: 25,
  },
  card: {
    backgroundColor: "#B2BEB5",
    margin: 20,
    padding: 20,
    borderRadius: 12,
    height: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "500"
  },
});
