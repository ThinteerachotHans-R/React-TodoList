import React from 'react'
import { useState,useEffect } from 'react';


const Filter = ({onFilterChange}) => {
  
  const [statusFilter,setStatusFilter] = useState("ทั้งหมด");
  const [priorityFilter,setPriorityFilter] = useState("ทั้งหมด");
  

  // 🔥 ส่งค่า default ไปที่ App ตอนโหลดครั้งแรก
    useEffect(() => {
    onFilterChange({
      status: "ทั้งหมด",
      priority: "ทั้งหมด"
    });
  }, []);


  // 🔥 ส่งค่าทุกครั้งที่ filter เปลี่ยน
    useEffect(() => {
    onFilterChange({
      status: statusFilter,
      priority: priorityFilter
    });
  }, [statusFilter, priorityFilter]);

  const getButtonStyle = (selected, current) => {
    return selected === current
      ? "px-3.5 py-2 bg-blue-500 text-white text-md rounded-sm"
      : "px-3.5 py-2 bg-gray-400 text-black text-md rounded-sm hover:bg-blue-500 hover:text-white";
  };


  
  return (
    <div className='flex flex-col bg-white rounded-[10px] p-4 gap-3 shadow-md'>
        <div className=' text-md font-bold'>กรองรายการ</div>
        <div className='flex flex-col gap-2 '>
            <div className='font-semibold text-md text-gray-600'>สถานะ:</div>
            <div className='flex justify-start gap-2'>
                <button className={getButtonStyle(statusFilter,"ทั้งหมด")} onClick = {() => setStatusFilter("ทั้งหมด")}>ทั้งหมด</button>
                <button className={getButtonStyle(statusFilter,"ยังไม่เสร็จ")} onClick = {() => setStatusFilter("ยังไม่เสร็จ")}>ยังไม่เสร็จ</button>
                <button className={getButtonStyle(statusFilter,"เสร็จแล้ว")} onClick = {() => setStatusFilter("เสร็จแล้ว")}>เสร็จแล้ว</button>
            </div>
        </div>
        <div className='flex flex-col gap-2 '>
            <div className='font-semibold text-md text-gray-600'>ความสำคัญ:</div>
            <div className='flex justify-start gap-2'> 
              <button className={getButtonStyle(priorityFilter,"ทั้งหมด")} onClick = {()=> {setPriorityFilter("ทั้งหมด")}}>ทั้งหมด</button>
              <button className={getButtonStyle(priorityFilter,"สำคัญ")}  onClick = {()=> {setPriorityFilter("สำคัญ")}}>สำคัญ</button>
              <button className={getButtonStyle(priorityFilter,"ปานกลาง")}  onClick = {()=> {setPriorityFilter("ปานกลาง")}}>ปานกลาง</button>
              <button className={getButtonStyle(priorityFilter,"ธรรมดา")}  onClick = {()=> {setPriorityFilter("ธรรมดา")}}>ธรรมดา</button>

            </div>
        </div>
        
    </div>
  )
}

export default Filter