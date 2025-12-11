import React from 'react'

const Ex6_ListRedering = () => {
const fruits=["apple","banana","cherry"]

 return (
    <div>

<ol>
{fruits.map((i)=><li>{i}</li>)}
 </ol>    
    </div> 
  )
}

export default Ex6_ListRedering
