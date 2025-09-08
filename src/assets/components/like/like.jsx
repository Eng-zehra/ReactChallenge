import React, { useState } from 'react'
import { AiFillDislike } from "react-icons/ai";
import { AiFillLike } from "react-icons/ai";
function like() {
  const[like,setlike]=useState(true)
  const handleLike=()=>{
    setlike(
      prev=>(prev,!prev)
    )
  }
  return (
    <div>
      <h1>LIKE AND DISKLIKS</h1>
      <button onClick={handleLike}>
        { like? <AiFillDislike  className='text-4xl'/>: <AiFillLike  className='text-4xl' />}
      </button>
    </div>
  )
}

export default like
