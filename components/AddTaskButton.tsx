import { Pressable, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export const AddTaskButton = () => {

    const router = useRouter();

    const handlePress = () =>{
        router.push('/(tabs)/addTodoScreen')
    }

  return (
    <Pressable style={styles.button} onPress={handlePress}>
      <MaterialIcons name="add" size={28} color="#fff" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    bottom: 40,
    right: 40,
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: "#1a73e8", 
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});
