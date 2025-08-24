import { TodoStatus } from '@/constants/Types';
import { RootState } from '@/store';
import { addTodo, saveTodos } from '@/store/todoSlice';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

export default function AddTodoScreen() {
  const router = useRouter();

  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [dateInput, setDateInput] = useState(''); 
  const [timeInput, setTimeInput] = useState(''); 
  const [location, setLocation] = useState('');

  const dispatch = useDispatch<any>();
  const todosLength = useSelector((state: RootState) => state.todos.todos.length);
  const todos = useSelector((state: RootState) => state.todos.todos);

  useEffect(() => {
    if (todos.length > 0) {
      dispatch(saveTodos(todos));
    }
  }, [todos, dispatch]);

  const parseDateTime = (dateStr: string, timeStr: string): Date | null => {
    const dateRegEx = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(\d{4})$/;
    const timeRegEx = /^([01][0-9]|2[0-3]):([0-5][0-9])$/;

    if(!dateRegEx.test(dateStr)){
      Alert.alert("Enter date correct!")
      return null;
    }

    if(!timeRegEx.test(timeStr)){
      Alert.alert("Enter time correct!")
      return null;
    }
    
    const dateParts = dateStr.split('.');
    const timeParts = timeStr.split(':');

    if (dateParts.length !== 3 || timeParts.length !== 2) return null;

    const day = parseInt(dateParts[0], 10);
    const month = parseInt(dateParts[1], 10) - 1; 
    const year = parseInt(dateParts[2], 10);

    const hours = parseInt(timeParts[0], 10);
    const minutes = parseInt(timeParts[1], 10);

    if (
      isNaN(day) || isNaN(month) || isNaN(year) ||
      isNaN(hours) || isNaN(minutes)
    ) return null;

    return new Date(year, month, day, hours, minutes);
  };

  const handleSave = () => {
    const dateTime = parseDateTime(dateInput, timeInput);

    if (!taskName || !location) {
      Alert.alert('Please fill all required fields!');
      return;
    } else if(!dateTime)
      return;

    dispatch(addTodo({
      id: todosLength + 1,
      name: taskName,
      description: taskDescription,
      status: TodoStatus.InProgress,
      date: dateTime.toISOString(),
      location,
    }));

    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Add task</Text>

        <TextInput
          style={styles.input}
          placeholder="Task name"
          value={taskName}
          onChangeText={setTaskName}
        />

        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Task description"
          value={taskDescription}
          onChangeText={setTaskDescription}
          multiline
        />

        <TextInput
          style={styles.input}
          placeholder="Location"
          value={location}
          onChangeText={setLocation}
        />

        <TextInput
          style={styles.input}
          placeholder="Date (dd.MM.yyyy)"
          value={dateInput}
          onChangeText={setDateInput}
        />

        <TextInput
          style={styles.input}
          placeholder="Time (HH:mm)"
          value={timeInput}
          onChangeText={setTimeInput}
        />

        <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={() => router.back()}>
          <Text style={[styles.buttonText, styles.cancelText]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    width: '85%',
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  textarea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#3b82f6',
  },
  cancelButton: {
    backgroundColor: '#f3f4f6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  cancelText: {
    color: '#111827',
  },
});
