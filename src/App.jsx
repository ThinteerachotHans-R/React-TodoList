import { useState } from 'react'
import Header from './Components/Header.jsx'
import AddTodo from './Components/AddTodo.jsx'
import TodoList from './Components/TodoList.jsx';
import Summary from './Components/Summary.jsx';
import Filter from './Components/Filter.jsx';


function App() {

  const [todos,setTodos] = useState([]);

  const [filter, setFilter] = useState({
    status: "ทั้งหมด",
    priority: "ทั้งหมด",
  });

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const filteredTodos = todos.filter(todo => {
    const statusMatch =
      filter.status === "ทั้งหมด" ||
      (filter.status === "เสร็จแล้ว" && todo.state === true) ||
      (filter.status === "ยังไม่เสร็จ" && todo.state === false);

    const priorityMatch =
      filter.priority === "ทั้งหมด" ||
      filter.priority === todo.priority;

    return statusMatch && priorityMatch;
  });
  

  const appendTodo = (newTodo) => {
    setTodos([...todos,newTodo]);
  }

  const deleteTodo = (index)=>{
    setTodos(todos.filter((_,i)=> i !== index));
  }

  const updateTodo = (index,newState)=>{
    setTodos(todos.map((todo,i) => i === index ? {...todo, state: newState} : todo));
  }




  // const filteredTodos




  return (
    <>
      <div className='bg-gray-300 flex flex-col min-h-screen mx-auto w-3xl gap-2'>
        <Header/>
        <AddTodo onAddTodo = {appendTodo}/>
        <Summary todos = {filteredTodos}/>
        <Filter onFilterChange = {handleFilterChange}/>
        <TodoList todos={filteredTodos} onUpdate = {updateTodo} onDelete = {deleteTodo}/>
      </div>
      
      
    </>
  )
}

export default App
