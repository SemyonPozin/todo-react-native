import { AddTaskButton } from "@/components/AddTaskButton";
import { SortFilters } from "@/components/SortFilters";
import { TodoList } from "@/components/TodoList";
import { COLORS } from "@/constants/Colors";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tasks</Text>
      <SortFilters />

      <TodoList />
      <AddTaskButton/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    paddingTop: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginLeft: 15,
    marginBottom: 10,
  },

});
