import React from 'react'
import TodoItem from './TodoItem.jsx';



const TodoList = ({todos,onUpdate,onDelete}) => {
  return (
    <div className='bg-white p-2 rounded-md flex flex-col gap-2'>
        {todos.map((todo,index)=>(
            <TodoItem index={index} todo={todo} onUpdate = {onUpdate} onDelete = {onDelete}/>
        ))}
    </div>
  )
}

export default TodoList