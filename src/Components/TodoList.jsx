import React from 'react'
import TodoItem from './TodoItem.jsx';



const TodoList = ({todos,onUpdate,onDelete}) => {
  return (
    <div className='bg-white p-4 rounded-[10px] flex flex-col gap-3 shadow-md'>
      <div className = "text-md">
        รายการงาน
      </div>  
      <div className='gap-2 flex flex-col'>
        {todos.map((todo,index)=>(
            <TodoItem index={index} todo={todo} onUpdate = {onUpdate} onDelete = {onDelete}/>
        ))}
      </div>  
        
        
    </div>
  )
}

export default TodoList