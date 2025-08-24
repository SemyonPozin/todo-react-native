import { COLORS } from '@/constants/Colors';
import { TodoSerialized } from '@/constants/Types';
import { RootState } from '@/store';
import { loadTodos, saveTodos } from '@/store/todoSlice';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function StackLayout() {
  const dispatch = useDispatch<any>();
  const todos: TodoSerialized[] = useSelector((state: RootState) => state.todos.todos);

  useEffect(() => {
    dispatch(loadTodos());
  }, [dispatch]);

  useEffect(() => {
    if (todos.length > 0) {
      dispatch(saveTodos(todos));
    }
  }, [todos, dispatch]);

  return (
    <Stack screenOptions={{ 
      headerShown: true,
      headerStyle: {
        backgroundColor: COLORS.background,
      },
      headerShadowVisible: false,
      }}>
      <Stack.Screen name="index" options={{ title: "" }} />
      <Stack.Screen name="addTodoScreen" options={{ title: "" }} />
      <Stack.Screen name="todos/[id]" options={{ title: "" }} />
    </Stack>
  );
}

