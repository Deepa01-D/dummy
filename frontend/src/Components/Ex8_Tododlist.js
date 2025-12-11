import React, { useState } from 'react'

const Ex8_Tododlist = () => {
    const [task,settask]=useState("")
    const [tasklist,settasklist]=useState([])

    const add=()=>{
        
    if(task.trim()==="")return;
    settasklist([...tasklist,task])
    settask("")

    }

  return (
    <div>

    <input type='text' placeholder='Enter the Task' value={task} onClick={()=>settask(e.target.value)}/>
    <button onClick={add}>Add</button>
<ul>
    {tasklist.map((e)=><li>{e}</li>)}
</ul>

    </div>
  )
}

export default Ex8_Tododlist
