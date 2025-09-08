import React, { useState } from 'react'

function Tusbax() {
    const[count,setCount]=useState(0)
    const handleCount=()=>{
    const increament=count+1
    if(count<=1000){
    setCount(increament)}
    if(count>=1000){
        setCount(0)
    }
}
  return (
    <div className='bg-black w-50 h-50 m-10 p-5'>
      <div className='bg-amber-300  w-40 h-20 p-10 rounded-2xl'>{count}</div>
      <button className='bg-white mt-10 p-2' onClick={handleCount}>start</button>
    </div>
  )
}

export default Tusbax
