import React from 'react'
import { useState } from 'react'


const PriorityButton = ({onSelect}) => {
  
  const [open,setOpen] = useState(false);  
  const [selected,setSelected] = useState("สำคัญ");

  const handleSelect = (label) =>{
    setSelected(label);
    onSelect(label);
    setOpen(false);
    
  }


  
  return (
    <div className='relative inline-block text-center'>
      <button className='bg-white border border-gray-400 p-2 rounded-md w-24 text-sm text-gray-700 hover:bg-gray-100'onClick = {()=>setOpen(!open)}>
        {selected} 
      </button>
      {open && (
        <div className='absolute mt-1 w-24 bg-white border border-gray-300 rounded-md shadow-lg z-10'>

        <div className=' text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("สำคัญ")}>สำคัญ</div>
        <div className=' text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("ธรรมดา")}>ธรรมดา</div>
        <div className=' text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("ค่อยๆทำ")}>ค่อยๆทำ</div>

        </div>

      )}

    </div>
  )
}

export default PriorityButton