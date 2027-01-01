import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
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
      <Link href="/idcard" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.linkText}>บัตรนักศึกษา</Text>
        </Pressable>
      </Link>
      <Link href="/checkin" asChild>
        <Pressable style={styles.link}>
          <Text style={styles.linkText}>เช็กชื่อ</Text>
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
    gap: 12,
  },
  link: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#dbeafe",
    borderRadius: 8,
  },
  linkText: {
    color: "#1d4ed8",
    fontWeight: "600",
  },
});
