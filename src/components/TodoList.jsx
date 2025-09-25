import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { deleteTodo, toggleTodoStatus } from '../store/todoSlice';
import TodoForm from './TodoForm';
import ConfirmModal from './ConfirmModal';
import './TodoList.css';

const TodoList: React.FC = () => {
  const todos = useSelector((state: RootState) => state.todos.todos);
  const dispatch = useDispatch();
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [todoToDelete, setTodoToDelete] = useState<Todo | null>(null);
  const [showModal, setShowModal] = useState(false);

  const pendingTodos = todos.filter(todo => todo.status === 'pending');

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleDeleteClick = (todo: Todo) => {
    setTodoToDelete(todo);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (todoToDelete) {
      dispatch(deleteTodo(todoToDelete.id));
      setShowModal(false);
      setTodoToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setTodoToDelete(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Your To Do</h1>
        <div className="todo-stats">
          Your remaining todos: {pendingTodos.length}
        </div>
      </div>

      <TodoForm 
        editingTodo={editingTodo} 
        onCancelEdit={() => setEditingTodo(null)}
      />

      <div className="todo-list">
        {todos.map(todo => (
          <div key={todo.id} className={`todo-item ${todo.status}`}>
            <div className="todo-content">
              <div className="todo-header-row">
                <h3 className="todo-title">{todo.title}</h3>
                <div className="todo-actions">
                  <button 
                    className="btn-edit"
                    onClick={() => handleEdit(todo)}
                  >
                    ✏️
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDeleteClick(todo)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p className="todo-text">{todo.content}</p>
              <div className="todo-meta">
                <span>Created: {formatDate(todo.createdAt)}</span>
                <span>Updated: {formatDate(todo.updatedAt)}</span>
              </div>
            </div>
            <div className="todo-status">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={todo.status === 'completed'}
                  onChange={() => dispatch(toggleTodoStatus(todo.id))}
                />
                <span className="checkmark"></span>
                <span className="status-text">
                  {todo.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="inspiration-quote">
        "Doing what you love is the cornerstone of having abundance in your life." - Wayne Dyer
      </div>

      <ConfirmModal
        isOpen={showModal}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        todo={todoToDelete}
      />
    </div>
  );
};

export default TodoList;