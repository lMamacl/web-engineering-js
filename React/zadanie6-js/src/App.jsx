import { useState } from 'react';
import AddTodo from './AddToDo';
import TaskList from './TaskList';
import Scoreboard from './Scorebaord';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, setTodos] = useState(
    initialTodos
  );
  function edition(){
    setTodos([
    ...todos, {id: 3, title: 'SMERF', done: false}
  ]);
  }
  function handleAddTodo(title) {
    const newToDo= {
      id: nextId++,
      title: title,
      done: false
    }
    setTodos( prevTodos=> [
      ...prevTodos, newToDo
    ]);
  }

  function handleChangeTodo(nextTodo) {
    setTodos(prevTodos=> 
      prevTodos.map(todo =>
        todo.id===nextTodo.id ? {...todo, ...nextTodo}: todo
      )
    );
  }

  function handleDeleteTodo(todoId) {
    setTodos(prevTodos => prevTodos.filter(todo =>todo.id !==todoId)
    );
  }

  return (
    <>
      <button onClick={edition}>Dodaj SMERF</button>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
            />
      <Scoreboard/>
    </>
  );
}
