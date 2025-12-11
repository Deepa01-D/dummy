import React, { useState } from 'react'

const Ex4_UsestateToggle = () => {
    const[toggle,settoggle]=useState("on")

  return (
    <div>
        <button onClick={()=>toggle === "on" ? settoggle("off"):settoggle("on") }>
          {toggle}</button>
      
       
    </div>
  )
}

export default Ex4_UsestateToggle


