import React from 'react'
import { useState } from 'react';

const ShowPriority = ({priority}) =>{
    if(priority === "สำคัญ"){
        return <div className='text-red-700 bg-red-100 text-sm pt-0.5 pb-1.5 pl-2 pr-1.5 rounded-md'> สำคัญ </div>
    } else if (priority === "ปานกลาง"){
        return <div className='text-yellow-700 bg-yellow-100 text-sm pt-0.5 pb-1.5 pl-2 pr-1.5 rounded-md'>ปานกลาง</div>
    } else {
        return <div className='text-blue-700 bg-blue-100 text-sm pt-0.5 pb-1.5 pl-2 pr-1.5 rounded-md '> ธรรมดา </div>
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
        <div className='flex justify-between rounded-md bg-white p-3 items-center shadow-md border border-gray-400 gap-3' >
            <div className ={`flex-3/5 flex px-7  ${todo.state && "line-through text-gray-500"}`} onClick = {handleToggle}> {todo.text} </div>
            <ShowPriority priority={todo.priority}/>
            <button className='bg-red-500 text-white text-md pl-3 pr-2.5 pt-0.5 pb-1.5 text-center rounded-md' onClick = {handleDelete} > ลบ </button>


        </div>
  )
}

export default TodoItem