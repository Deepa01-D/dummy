import React from 'react'

const Ex7_Conditional_rendering = () => {
    const looged=true
  return (
    <div>
        {looged ===true ?
        <h1>hi hello welcom</h1>
    : <h1>please log in </h1>}
      
    </div>
  )
}

export default Ex7_Conditional_rendering
