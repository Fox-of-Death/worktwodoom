import { StyleSheet, Text, View } from "react-native";

type StatusBadgeProps = {
  label: string;
  color?: string;
};

export default function StatusBadge(props: StatusBadgeProps) {
  const backgroundColor = props.color ?? "#64748b";

  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={styles.label}>{props.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});
