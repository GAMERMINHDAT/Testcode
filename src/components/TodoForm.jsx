import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, updateTodo } from '../store/todoSlice';
import { Todo } from '../store/todoSlice';
import './TodoForm.css';

interface TodoFormProps {
  editingTodo: Todo | null;
  onCancelEdit: () => void;
}

const TodoForm: React.FC<TodoFormProps> = ({ editingTodo, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setContent(editingTodo.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editingTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) return;

    if (editingTodo) {
      dispatch(updateTodo({
        id: editingTodo.id,
        title: title.trim(),
        content: content.trim(),
      }));
      onCancelEdit();
    } else {
      dispatch(addTodo({
        title: title.trim(),
        content: content.trim(),
      }));
    }

    setTitle('');
    setContent('');
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    onCancelEdit();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2>{editingTodo ? 'Edit Task' : 'Add new task'}</h2>
      
      <div className="form-group">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <textarea
          placeholder="Task description"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="form-textarea"
          rows={3}
        />
      </div>
      
      <div className="form-actions">
        {editingTodo && (
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Cancel
          </button>
        )}
        <button type="submit" className="btn-submit">
          {editingTodo ? 'Update Task' : 'Add Task'}
        </button>
      </div>
    </form>
  );
};

export default TodoForm;