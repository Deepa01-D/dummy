


// import React, { useRef } from "react";

// function RenderCounter() {
//   const renderCount = useRef(0);

//   renderCount.current += 1; // Increment on every render

//   return (
//     <div>
//       <h2>Render Counter</h2>
//       <p>This component has rendered {renderCount.current} times.</p>
//     </div>
//   );
// }

// export default RenderCounter;


import React, { useRef } from 'react'

const Ex12_UseRef = () => {
 const inputref=useRef(null)


 const handlefocus=()=>{
  inputref.current.focus()
 }


  return (
    <div>
      <input ref={inputref} type='text'/>
    <button onClick={handlefocus}>Focus</button>
    </div>
  )
}

export default Ex12_UseRef
