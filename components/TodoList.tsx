import { COLORS } from "@/constants/Colors";
import { RootState } from "@/store";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { StatusBar } from "./StatusBar";

export const TodoList = () => {

  const router = useRouter();
  const data = useSelector((state: RootState) => state.todos.todos);
  const loading = useSelector((state: RootState) => state.todos.loading);
  const error = useSelector((state: RootState) => state.todos.error);

  const handlePress = (id: number) => {
    router.push({
      pathname: '/todos/[id]', 
      params: { id: id.toString() },
    });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <MaterialIcons name="error" size={48} color={COLORS.error || "#ef4444"} />
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      {data.length > 0 && <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          
          <Pressable style={styles.todoContainer} onPress={()=>handlePress(item.id)}>

            <Text style={styles.todoTitle}>{item.name}</Text>


            <View style={styles.row}>
              <MaterialIcons name="event" size={16} color={COLORS.textSecondary} />
              <Text style={styles.dateText}>
                {new Date(item.date).toLocaleDateString() + " " + new Date(item.date).toLocaleTimeString()}
              </Text>
            </View>

            <StatusBar status={item.status}  id={undefined} func={undefined} disabled={false}/>
          </Pressable>

          
        )}
      />}
      {!data.length && !loading && <Text style={styles.noTasksText}>No tasks yet...</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  errorText: {
    marginTop: 10,
    fontSize: 16,
    color: COLORS.error || "#ef4444",
    textAlign: 'center',
  },
  todoContainer: {
    backgroundColor: COLORS.background,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  dateText: {
    marginLeft: 6,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  noTasksText: {
    textAlign: "center",
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: 50,
  },
});
