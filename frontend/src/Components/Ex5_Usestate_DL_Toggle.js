import React, { useState } from 'react'

const Ex5_Usestate_DL_Toggle = () => {
    const [dark,setdark]=useState(false)
  return (
    <div style={{
        backgroundColor:dark ?"black":"white",
        color:dark?"white":"black",
        height:"100vh",
        transition:"1s"
    }}>
      
      <button onClick={()=>setdark(!dark)}>{dark ?"light":"dark"}</button>
      <h1>hi deepa</h1>
    </div>
  )
}

export default Ex5_Usestate_DL_Toggle
