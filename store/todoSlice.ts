import { TodoSerialized, TodoStatus } from "@/constants/Types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

type TodosState = {
  todos: TodoSerialized[];
  loading: boolean;
  error: string | null;
};

const initialState: TodosState = {
  todos: [],
  loading: false,
  error: null,
};
 
export const loadTodos = createAsyncThunk("todos/load", async () => {
  try {
    const value = await AsyncStorage.getItem("todos");
    if (value === null) {
      await AsyncStorage.setItem('todos', JSON.stringify([]));
      return [];
    }
      
    if (value) {
      const parsedTodos = JSON.parse(value) as TodoSerialized[];
      return parsedTodos || [];
    }
  } catch (e) {
    console.error("Error loading todos:", e);
    throw new Error("Failed to load todos");
  }
  return [];
});
 
export const saveTodos = createAsyncThunk(
  "todos/save",
  async (todos: TodoSerialized[]) => {
    try {
      await AsyncStorage.setItem("todos", JSON.stringify(todos));
      return todos;
    } catch (e) {
      console.error("Error saving todos:", e);
      throw new Error("Failed to save todos");
    }
  }
);

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<TodoSerialized>) => {
      state.todos.push(action.payload);
    },
    removeTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((item) => item.id !== action.payload);
    },
    updateStatus: (
      state,
      action: PayloadAction<{ id: number; status: TodoStatus }>
    ) => {
      const todo = state.todos.find((item) => item.id === action.payload.id);
      if (todo) {
        todo.status = action.payload.status;
      }
    },
    sortTodoList: (state, action: PayloadAction<"date" | "status">) => {
      if(action.payload === "date"){
        state.todos = state.todos.sort((a : TodoSerialized, b : TodoSerialized)=>{
          if(a.date > b.date)
            return -1;
          else return 1;
        })
      } else {
        state.todos = state.todos.sort((a : TodoSerialized, b : TodoSerialized)=>{
          if(a.status < b.status)
            return -1;
          else return 1;
        })
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
        state.error = null;
      })
      .addCase(loadTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load todos";
      })
      .addCase(saveTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveTodos.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(saveTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to save todos";
      });
  },
});

export const { addTodo, removeTodo, updateStatus, sortTodoList, clearError } =
  todoSlice.actions;
export default todoSlice.reducer;
