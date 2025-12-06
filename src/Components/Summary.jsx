import React from 'react'

const Summary = ({todos}) => {
  
    const total = todos.length;
    const completed = todos.filter(todo => todo.state === true).length;
    const incomplete = total-completed;
  
    return (
    <div className='flex flex-col bg-white gap-1 p-2 rounded-md '>
        <div className='flex justify-evenly gap-3 items-center'>
            <div className=' text-center'>ทั้งหมด</div>
            <div className=' text-center'>เสร็จแล้ว</div>
            <div className=' text-center'>ยังไม่เสร็จ</div>
        </div>
        <div className='flex justify-evenly gap-3 items-center'>
            <div className='text-center px-[20.43px]'>{total}</div>
            <div className='px-[24.64px] text-center'>{completed}</div>
            <div className='px-[28.54px] text-center'>{incomplete}</div>
        </div>

    </div>
  )
}

export default Summary