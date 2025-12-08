import React from 'react'
import { useState } from 'react'
import PriorityButton from './PriorityButton'

const AddTodo = ({onAddTodo}) => {
  
    const [text,setText] = useState("");
    const [priority,setPriority] = useState(null);

    

    const handleAdd = () =>{
        
    if(!priority){
        alert("กรุณาเลือกความสำคัญของงาน");
        return;
    }

    if(text.trim()=== ""){
        alert("กรุณาพิมพ์ชื่องาน");
        return;
    }

        
        
        const newTodo = {
            text,
            priority,
            state :false
        }
        onAddTodo(newTodo);
        setText("")
        setPriority(null);

    }


    return (  
        <div className='flex flex-col bg-white p-4  rounded-md shadow-md gap-3 '>
            <div className='flex mx-0'>
                <p className='text-md font-medium text-black'>เพิ่มงานใหม่</p>
            </div>
            <div className='mx-0 flex gap-2 justify-center items-center mb-[7.6px] '>
                <input type="text" name="addtodo" id="addtodo" placeholder='พิมพ์ชื่องาน.....' className='flex-7/10 h-10 border-[0.8px] border-gray-500 rounded-md px-2 font-sans'  value={text} onChange={(e) => setText(e.target.value)}/>
                <PriorityButton onSelect={(value) => setPriority(value)}/>
                <button className='bg-blue-500 text-white font-medium text-md pb-3 pt-1.5 px-6 rounded-md w-[72px] ' onClick = {handleAdd} > เพิ่ม </button>
            </div>
        </div>
  )
}

export default AddTodo