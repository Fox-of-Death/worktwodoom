import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Link href="/profile" asChild>
        <Pressable>
          <Text>Profile</Text>
        </Pressable>
      </Link>
      <Link href="/students">
        <Pressable>
          <Text>Student</Text>
        </Pressable>
      </Link>
      <Link href="/tasks">
        <Pressable>
          <Text>Tasks</Text>
        </Pressable>
      </Link>
      <Link href="/idcard">
        <Pressable>
          <Text>บัตรนักเรียน</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
