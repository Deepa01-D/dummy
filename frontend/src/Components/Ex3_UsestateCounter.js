import React, { useState } from 'react'

const Ex3_UsestateCounter = () => {

  const[counter,setcounter]=useState(0)

function inc(){
  setcounter(counter+1)

}

  return (
    <div>
      {counter}
        <button onClick={inc}>+</button>
     
    </div>
  )
}

export default Ex3_UsestateCounter
