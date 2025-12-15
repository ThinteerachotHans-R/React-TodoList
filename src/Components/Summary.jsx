import React from 'react'

const Summary = ({todos}) => {
  
    const total = todos.length;
    const completed = todos.filter(todo => todo.state === true).length;
    const incomplete = total-completed;
  
    return (
    <div className='flex flex-col bg-white  p-4 rounded-[10px] shadow-md'>
        <div className='flex justify-evenly gap-3 items-center'>
            <div className=' text-center'>ทั้งหมด</div>
            <div className=' text-center'>เสร็จแล้ว</div>
            <div className=' text-center'>ยังไม่เสร็จ</div>
        </div>
        <div className='flex justify-evenly gap-3 items-center'>
            <div className='text-center px-[20.43px] text-blue-600'>{total}</div>
            <div className='px-[24.64px] text-center text-green-600'>{completed}</div>
            <div className='px-[28.54px] text-center text-orange-600'>{incomplete}</div>
        </div>

    </div>
  )
}

export default Summary