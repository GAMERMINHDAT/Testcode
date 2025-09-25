import { useDispatch } from "react-redux";
import { toggleStatus, deleteTodo, Todo } from "../features/todos/todoSlice";
import { AppDispatch } from "../app/store";

export default function TodoItem({ todo }: { todo: Todo }) {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc chắn muốn xoá task này?")) {
      dispatch(deleteTodo(todo.id));
    }
  };

  return (
    <div className="flex items-center justify-between border p-2 rounded mb-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.status}
          onChange={() => dispatch(toggleStatus(todo.id))}
        />
        <span className={todo.status ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </div>
      <button
        onClick={handleDelete}
        className="text-red-500 font-bold"
      >
        X
      </button>
    </div>
  );
}