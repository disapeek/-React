import TodoList from "./components/TodoList";

function App() {
  const todos = [
    { id: 1, text: "Вивчити React" },
    { id: 2, text: "Зробити домашнє завдання" },
    { id: 3, text: "Завантажити проєкт на GitHub" },
  ];

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoList todos={todos} />
    </div>
  );
}

export default App;
