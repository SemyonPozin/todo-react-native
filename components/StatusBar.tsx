import { View, Text, StyleSheet, Pressable } from "react-native"
import { COLORS } from "@/constants/Colors"
import { TodoStatus } from "@/constants/Types"

type changeStatusFunc = (id:number)=>void

export const StatusBar = ({ 
  status,
  func,
  id,
  disabled
} : { 
  status: TodoStatus,
  func : changeStatusFunc | undefined,
  id : number | undefined,
  disabled : boolean
}) => {
  const handlePress = () => {
    if (!disabled && func && id !== undefined) {
      func(id);
    }
  };

  return (
    <Pressable 
      onPress={handlePress}
      disabled={disabled}
      style={[
        styles.statusContainer,
        status === TodoStatus.InProgress && { backgroundColor: COLORS.statusInProgressBg },
        status === TodoStatus.Completed && { backgroundColor: COLORS.statusCompletedBg },
        status === TodoStatus.Cancelled && { backgroundColor: COLORS.statusCancelledBg },
        !disabled && styles.pressable,
        disabled && styles.disabled,  
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === TodoStatus.InProgress && { color: COLORS.statusInProgressText },
          status === TodoStatus.Completed && { color: COLORS.statusCompletedText },
          status === TodoStatus.Cancelled && { color: COLORS.statusCancelledText },
          disabled && { opacity: 0.6 },
        ]}
      >
        {status === TodoStatus.InProgress 
          ? "in progress" 
          : status === TodoStatus.Cancelled 
            ? "cancelled" 
            : "completed"}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  statusContainer: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "600",
  },
  pressable: {
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3, 
  },
  disabled: {
    opacity: 0.75, 
  }
})
