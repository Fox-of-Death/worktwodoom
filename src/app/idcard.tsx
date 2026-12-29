import { FlatList, StyleSheet, Text, View } from "react-native";
import { students } from "./../data";
import StudentCard from "@/components/StudentCard";

export default function idcard() {
  const student = students[0];
  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={
          ({ item }) => null /* TODO 5 : ส่ง item ให้ StudentCard ผ่าน props */
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  card: {
    // TODO 1 : ให้วงกลมกับข้อความเรียงกันแนวนอน และอยู่กึ่งกลางในแนวตั้ง
    gap: 14,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    // TODO 2 : ให้ตัวอักษรย่ออยู่กึ่งกลางวงกลม ทั้งแนวตั้งและแนวนอน
  },
  avatarText: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: "bold" },
  detail: { color: "#64748b" },
  list: { padding: 16, gap: 12 },
});
