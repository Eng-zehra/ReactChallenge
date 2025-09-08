import React, { useState } from 'react'
// Simple ToDo App With my Own
function todoListApp() {
    const[text,setText]=useState('') // THis array if for inputs
    const[store,setStore]=useState([]); //To Store Date
  const  handclick=()=>{
   
    setStore(
        prev=>[...prev,text]
    )
    setText('')
    }

  return (
    <div>
      <h1 className='text-center p-5 bg-green-300'>Simple ToDo App</h1>
      <input 
      type="text"
      placeholder='Input type'
      className='border-green-300 m-3 p-2'
      value={text}
      onChange={(e)=>setText(e.target.value)}
        />
      <button 
      className='bg-green-300 p-2 rounded-2 '
      onClick={handclick}>
        Click</button>
        {
      <ul className='p-10 font-medium font-serif list-decimal'>
        {
          store.map((str,index)=>{
            return(
                <li 
                key={index}
                className=''
                >{str}</li>
            )
          })
        }
        
      </ul>
      }
    </div>
  )
}

export default todoListApp
