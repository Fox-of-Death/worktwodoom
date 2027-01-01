import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import StatusBadge from "@/components/StatusBadge";
import SummaryBar from "@/components/SummaryBar";
import { students as studentData } from "@/data";
import { AttendanceStudent } from "@/types";

export default function Checkin() {
  const [students, setStudents] = useState<AttendanceStudent[]>(
    studentData.map((s) => ({ ...s, present: false }))
  );
  const [search, setSearch] = useState("");

  const toggle = (id: number) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s))
    );
  };

  const resetAll = () => {
    setStudents((prev) => prev.map((s) => ({ ...s, present: false })));
  };

  const shown = students.filter((s) => s.name.includes(search));

  const presentCount = students.filter((s) => s.present).length;

  return (
    <View style={styles.container}>
      <SummaryBar
        present={presentCount}
        total={students.length}
        allPresent={students.length > 0 && presentCount === students.length}
      />
      <TextInput
        style={styles.input}
        placeholder="ค้นหาชื่อ"
        value={search}
        onChangeText={setSearch}
      />
      <Pressable style={styles.resetButton} onPress={resetAll}>
        <Text style={styles.resetText}>เริ่มเช็กใหม่</Text>
      </Pressable>
      <FlatList
        data={shown}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>ไม่พบนักศึกษา</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.nameBox}>
              <Text style={styles.name}>{item.name}</Text>
            </View>
            <Pressable onPress={() => toggle(item.id)}>
              <StatusBadge
                label={item.present ? "มา" : "ขาด"}
                color={item.present ? "#16a34a" : "#dc2626"}
              />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: "#fff",
  },
  resetButton: {
    backgroundColor: "#e2e8f0",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  resetText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  list: { gap: 8 },
  empty: { textAlign: "center", color: "#94a3b8", marginTop: 24 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    elevation: 1,
  },
  nameBox: { flex: 1 },
  name: { fontSize: 17 },
});
