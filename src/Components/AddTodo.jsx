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
        <div className='flex flex-col bg-white px-4 py-2 rounded-md shadow-md gap-1 '>
            <div className='flex mx-0'>
                <p className='text-2xl font-medium text-black'>เพิ่มรายการงาน</p>
            </div>
            <div className='mx-0 flex gap-2 justify-center items-center py-4 '>
                <input type="text" name="addtodo" id="addtodo" placeholder='พิมพ์ชื่องาน.....' className='flex-4/5 h-10 border border-gray-500 rounded-md px-2 font-sans'  value={text} onChange={(e) => setText(e.target.value)}/>
                <PriorityButton onSelect={(value) => setPriority(value)}/>
                <button className='bg-blue-600 text-white font-medium text-sm p-3 rounded-md flex-1/10 ' onClick = {handleAdd} > เพิ่ม </button>
            </div>
        </div>
  )
}

export default AddTodo