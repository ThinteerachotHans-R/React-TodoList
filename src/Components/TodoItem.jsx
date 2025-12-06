import React from 'react'
import { useState } from 'react';

const ShowPriority = ({priority}) =>{
    if(priority === "สำคัญ"){
        return <div className='text-red-600 bg-red-300 text-sm p-2 rounded-md'> สำคัญ </div>
    } else if (priority === "ธรรมดา"){
        return <div className='text-yellow-600 bg-yellow-300 text-sm p-2 rounded-md'> ธรรมดา </div>
    } else {
        return <div className='text-indigo-600 bg-indigo-300 text-sm p-2 rounded-md '> ค่อยๆทำ </div>
    }
}

const TodoItem = ({todo,index,onUpdate,onDelete}) => {
  
    const[todoState,setTodoState] = useState(todo.state);

    const handleToggle = () => {
        const newState = !todoState;     // toggle state ใน component
        setTodoState(newState);          // update state ในตัวมันเอง
        onUpdate(index, newState);       // ส่งค่าใหม่กลับไป App
    };

    const handleDelete = ()=>{
        onDelete(index);
    }



    return (
        <div className='flex justify-between rounded-md bg-white p-2 items-center shadow-md border border-gray-400' >
            <span className ={`px-5  ${todo.state ? "line-through text-gray-500" : ""}`} onClick = {handleToggle}> {todo.text} </span>
            <ShowPriority priority={todo.priority}/>
            <button className='bg-red-600 text-white text-sm py-2 px-4 text-center rounded-md' onClick = {handleDelete} > ลบ </button>


        </div>
  )
}

export default TodoItem