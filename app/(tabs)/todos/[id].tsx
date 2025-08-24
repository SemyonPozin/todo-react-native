import { StatusBar } from "@/components/StatusBar";
import { COLORS } from "@/constants/Colors";
import { TodoStatus } from "@/constants/Types";
import { RootState } from "@/store";
import { removeTodo, saveTodos, updateStatus } from "@/store/todoSlice";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

const TodoScreen = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter(); 
  const dispatch = useDispatch<any>();

  const [disabledStatusButton, setdisabledStatusButton] = useState(true)

  const todo = useSelector((state: RootState) =>
    state.todos.todos.find(item => item.id.toString() === id)
  );

  const todos = useSelector((state: RootState) => state.todos.todos);

  useEffect(() => {
    if (todos.length > 0) {
      dispatch(saveTodos(todos));
    }
  }, [todos, dispatch]);

  if (!todo) return null;

  const handleEdit = () => {
    setdisabledStatusButton(!disabledStatusButton);
  };

  const handleDelete = () => {
    dispatch(removeTodo(parseInt(id.toString())));
    router.back();
  };

  const changeStatusFunc = (id : number) =>{
    let status : TodoStatus = (todo.status + 1) % 3;
    dispatch(updateStatus({id, status}));
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{todo.name}</Text>
        {todo.description ? (
          <Text style={styles.description}>{todo.description}</Text>
        ) : null}

        <View style={styles.row}>
          <MaterialIcons name="event" size={20} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>
            {new Date(todo.date).toLocaleDateString() + " " + new Date(todo.date).toLocaleTimeString()}
          </Text>
        </View>

        {todo.location ? (
          <View style={styles.row}>
            <MaterialIcons name="place" size={20} color={COLORS.textSecondary} />
            <Text style={styles.infoText}>{todo.location}</Text>
          </View>
        ) : null}

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status</Text>
          <StatusBar 
           status={todo.status}
           id={parseInt(id.toString())}
           func={changeStatusFunc}
           disabled={disabledStatusButton}/>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <Pressable style={[styles.button, styles.editButton]} onPress={handleEdit}>
          <Text style={styles.editText}>Edit</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.deleteButton]} onPress={handleDelete}>
          <Text style={styles.deleteText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 40,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1, 
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: 18,
    marginBottom: 16,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 16,
    color: COLORS.textSecondary,
    flexShrink: 1,
  },
  statusContainer: {
    marginTop: 16,
  },
  statusLabel: {
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingTop: 20, 
    marginBottom: 30
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 8,
  },
  editButton: {
    backgroundColor: "#f0f0f0",
  },
  deleteButton: {
    backgroundColor: "#f9e0e0",
  },
  editText: {
    color: "#1a73e8",
    fontWeight: "600",
    fontSize: 16,
  },
  deleteText: {
    color: "#d32f2f",
    fontWeight: "600",
    fontSize: 16,
  },
});