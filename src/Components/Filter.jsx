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
      ? "p-2 bg-indigo-600 text-white text-lg rounded-md"
      : "p-2 bg-gray-400 text-black text-lg rounded-md hover:bg-indigo-600 hover:text-white";
  };


  
  
  return (
    <div className='flex flex-col bg-white rounded-md p-2 gap-2 '>
        <div className='text-xl font-bold'>กรองรายการ</div>
        <div className='flex flex-col gap-2 '>
            <div className='font-semibold text-lg text-gray-600'>สถานะ:</div>
            <div className='flex justify-start gap-2'>
                <button className={getButtonStyle(statusFilter,"ทั้งหมด")} onClick = {() => setStatusFilter("ทั้งหมด")}>ทั้งหมด</button>
                <button className={getButtonStyle(statusFilter,"เสร็จแล้ว")} onClick = {() => setStatusFilter("เสร็จแล้ว")}>เสร็จแล้ว</button>
                <button className={getButtonStyle(statusFilter,"ยังไม่เสร็จ")} onClick = {() => setStatusFilter("ยังไม่เสร็จ")}>ยังไม่เสร็จ</button>
            </div>
        </div>
        <div className='flex flex-col gap-2 '>
            <div className='font-semibold text-lg text-gray-600'>ความสำคัญ:</div>
            <div className='flex justify-start gap-2'> 
              <button className={getButtonStyle(priorityFilter,"ทั้งหมด")} onClick = {()=> {setPriorityFilter("ทั้งหมด")}}>ทั้งหมด</button>
              <button className={getButtonStyle(priorityFilter,"สำคัญ")}  onClick = {()=> {setPriorityFilter("สำคัญ")}}>สำคัญ</button>
              <button className={getButtonStyle(priorityFilter,"ธรรมดา")}  onClick = {()=> {setPriorityFilter("ธรรมดา")}}>ธรรมดา</button>
              <button className={getButtonStyle(priorityFilter,"ค่อยๆทำ")}  onClick = {()=> {setPriorityFilter("ค่อยๆทำ")}}>ค่อยๆทำ</button>

            </div>
        </div>
        
    </div>
  )
}

export default Filter