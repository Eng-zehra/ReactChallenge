import React, { useState } from 'react'

function searc() {
    const [family,setFamily]=useState(['sahra','saadaq','abdirizak','omar','xaashi'])
    const[text,setText]=useState('')
    const handleSearch=()=>{
       const happy= family.filter((e)=>e.includes(text))
    }
  return (
    <div>
        <input type="text" placeholder='Inter what you search' onChange={(e)=>setText(e.target.value)} value={text}  />
        <button onClick={handleSearch}>search</button>
        {text.length>0?(happy.map((texts)=>texts)):<p>kuma jiro</p>}
    </div>
  )
}

export default searc
