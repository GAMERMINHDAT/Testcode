import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Todo {
  id: string;
  title: string;
  content: string;
  status: 'pending' | 'completed';
  createdAt: string;
  updatedAt: string;
}

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ title: string; content: string }>) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        title: action.payload.title,
        content: action.payload.content,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.todos.push(newTodo);
    },
    updateTodo: (state, action: PayloadAction<{ id: string; title: string; content: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
        todo.content = action.payload.content;
        todo.updatedAt = new Date().toISOString();
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload);
    },
    toggleTodoStatus: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.status = todo.status === 'pending' ? 'completed' : 'pending';
        todo.updatedAt = new Date().toISOString();
      }
    },
  },
});

export const { addTodo, updateTodo, deleteTodo, toggleTodoStatus } = todoSlice.actions;
export default todoSlice.reducer;