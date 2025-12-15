import React from 'react'

const Header = () => {
  return (
    <div className='bg-white flex justify-between items-center p-4 shadow-md rounded-xl mx-0 gap-2 '>
        <div className='flex flex-col'>
            <p className='text-2xl font-medium text-black'>รายการงาน</p>
            <p className='text-sm font-medium text-gray-500'>สวัสดี Demo</p>
        </div> 
        <div>
            <button className='bg-red-500 px-3.5 pt-1.5 pb-2.5 text-white text-md font-light rounded-sm my-2.5'> ออกจากระบบ </button>
        </div>
    </div> 
  )
}

export default Header