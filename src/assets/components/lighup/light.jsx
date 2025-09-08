import React, { useState } from 'react'

function light() {
    const [lights,setLIght]=useState([true,true,true,true,true])
    const handleChange=(i)=>{
        setLIght(
            (prev=>prev.map((ligh,index)=>{
                return index=== i ? !ligh:ligh
            }
        )
        ))
    }
  return (
    <div className='flex p-5'>
      <div className={`${lights[0] ? 'opacity-100':'opacity-50'}  bg-red-500 w-50 h-50`} onClick={()=>handleChange(0)}></div>
    <div className={`${lights[1] ?   'opacity-100':'opacity-50'}  bg-blue-500 w-50 h-50`} onClick={()=>handleChange(1)}></div>
    <div className={`${lights[2] ?   'opacity-100':'opacity-50'}  bg-green-500 w-50 h-50`} onClick={()=>handleChange(2)}></div>
    <div className={`${lights[3] ?   'opacity-100':'opacity-50'}  bg-pink-500 w-50 h-50`} onClick={()=>handleChange(3)}></div>


     
    </div>
  )
}

export default light
