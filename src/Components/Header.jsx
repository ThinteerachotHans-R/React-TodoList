import React from 'react'

const Header = () => {
  return (
    <div className='bg-white flex justify-between items-center p-4 shadow-md rounded-md mx-0 gap-2 '>
        <div className='flex flex-col'>
            <p className='text-2xl font-medium text-black'>รายการงาน</p>
            <p className='text-sm font-medium text-gray-500'>สวัสดี Demo</p>
        </div>
        <div>
            <button className='bg-red-600 p-2 text-white text-sm font-light rounded-md'> ออกจากระบบ </button>
        </div>
    </div> 
  )
}

export default Header