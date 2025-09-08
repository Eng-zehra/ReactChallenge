import React, { useState } from 'react'

function searching() {
    const [family,setFamily]=useState(['sahra','cabdalla','abdirahmna','abdiwahab','muscab','iqara','cabdicaziz'])
    const [input,setInput]=useState('')
    const [results,setResults]=useState([])
    const handleFilter=()=>{
        const result =family.filter((e)=>e.includes(input.toLowerCase()))
        setResults(result)
        
    }
  return (
    <div>
        <input type="text"  onChange={(e)=>setInput(e.target.value)} value={input}/>
        <button onClick={handleFilter}>search</button>
        {results.length>0?(results.map((e,index)=><p key={index}>{e}</p>)):(<p>kuma jir</p>)}
     
    </div>
  )
}

export default searching
