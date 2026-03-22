import TodoItem from "./TodoItem";

function TodoList({ todos }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} text={todo.text} />
      ))}
    </div>
  );
}

export default TodoList;
