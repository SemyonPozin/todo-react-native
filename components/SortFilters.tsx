import { COLORS } from "@/constants/Colors";
import { sortTodoList } from "@/store/todoSlice";
import { useDebugValue, useEffect, useState } from "react"
import { Pressable, View, StyleSheet, Text } from "react-native"
import { GestureResponderEvent } from "react-native";
import { useDispatch } from "react-redux";


type sortFunc = () => void;

export const SortFilters = () => {

    const dispatch = useDispatch();

    const [sortBy, setSortBy] = useState<"date" | "status">("date");

    const handlePress = (e : GestureResponderEvent, sortByArg : "date" | "status") => {
      setSortBy(sortByArg);
    }

    useEffect(()=>{
      dispatch(sortTodoList(sortBy))
    }, [sortBy])

    return (
    <View style={styles.container}>
      <Pressable
        onPress={(e) => handlePress(e, "date")}
        style={[
          styles.filterButton,
          sortBy === "date" ? styles.chosen : styles.notChosen,
          styles.borderRadiusLeft
        ]}
      >
        <Text style={sortBy === "date" ? styles.chosenText : styles.notChosenText}>
          By date
        </Text>
      </Pressable>

      <Pressable
        onPress={(e) => handlePress(e, "status")}
        style={[
          styles.filterButton,
          sortBy === "status" ? styles.chosen : styles.notChosen,
          styles.borderRadiusRight
        ]}
      >
        <Text style={sortBy === "status" ? styles.chosenText : styles.notChosenText}>
          By status
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginVertical: 10,
    marginLeft: 15
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    // borderRadius: 7,
    // marginHorizontal: 5,
    borderWidth: 1,
  },
  chosen: {
    backgroundColor: 'rgb(163, 200, 233)',
    borderColor: 'rgb(163, 200, 233)',
  },
  notChosen: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  chosenText: {
    color: COLORS.textPrimary,
    fontWeight: "600",
    fontSize: 14,
  },
  notChosenText: {
    color: COLORS.textSecondary,
    fontWeight: "500",
    fontSize: 14,
  },
  borderRadiusRight: {
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
  },
  borderRadiusLeft: {
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7
  }
});