import React, { useState } from 'react'

function showmore() {
    const [text,setText]=useState(true)
  return (
    <>
    <div>
      <div>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
        {
            text?<p> 
        Laborum distinctio molestias, iusto veritatis unde animi.
        Eligendi iusto quaerat delectus eos!</p>
        :<p></p>
       
        }
        <button onClick={()=>setText(!text)} className='bg-amber-900 p-2'>
        {text?"show more":"show less"}
      </button>
      </div>
 
</div>
  </>
  )
}

export default showmore
