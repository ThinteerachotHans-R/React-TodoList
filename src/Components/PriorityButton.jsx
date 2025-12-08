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
      <button className='bg-white border border-gray-400 p-2.5 rounded-sm w-[61px] text-[10px] text-gray-700 hover:bg-gray-100'onClick = {()=>setOpen(!open)}>
        {selected} 
      </button>
      {open && (
        <div className='absolute mt-1 w-[62 px] bg-white border border-gray-300 shadow-lg z-10'>

        <div className='text-[10px] text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("สำคัญ")}>สำคัญ</div>
        <div className='text-[10px] text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("ปานกลาง")}>ปานกลาง</div>
        <div className='text-[10px] text-black bg-white hover:bg-indigo-600 hover:text-white p-2' onClick = {() =>handleSelect("ธรรมดา")}>ธรรมดา</div>

        </div>

      )}

    </div>
  )
}

export default PriorityButton