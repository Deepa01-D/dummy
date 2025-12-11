import React, { useEffect, useState } from 'react'

const Ex11_Useeffect = () => {

const[inc,setinc]=useState(0);
const[dec,setdec]=useState(0);

function increment(){
  setinc(inc+1)
}
function decrement(){
  setdec(dec-1)
}

useEffect(()=>{
  alert("hello welcome")
}) //no dependcies

useEffect(()=>{
  console.log("hello")
},[]) //empty dependcies


useEffect(()=>{
  console.log("hello")
},[inc,dec]) //state dependcies





  return (
    <div>
      {inc}<br/>
      <button onClick={increment}>Inc</button><br/>

       {dec}<br/>
      <button onClick={decrement}>Dec</button>
      
    </div>
  )
}

export default Ex11_Useeffect















































// import React, { useEffect } from 'react'

// const Ex11_Useeffect = () => {

//       const [inc,setinc]=React.useState(0)
//       const [dec,setdec]=React.useState(0)

//       function incc(){
//         setinc(inc+1)
//       }
//        function decc(){
//         setdec(dec-1)
//       }

// useEffect(()=>{
//   console.log("renderingggg.......")
// },[])

//   return (
//     <div>


// {inc}{dec}
// <button onClick={incc} >Inc</button>
// <button onClick={decc}>Dec</button>

      

//     </div>
//   )
// }

// export default Ex11_Useeffect




// //Api INtegration in Useeffect ..
// import React, { useState, useEffect } from "react";

// function Advice() {
//   const [advice, setAdvice] = useState("");

//   const fetchAdvice = async () => {
//     const response = await fetch("https://api.adviceslip.com/advice");
//     const data = await response.json();
//     setAdvice(data.slip.advice);
   
//   };

//   useEffect(() => {
//     fetchAdvice();
//   }, []); // runs once on mount

//   return (
//     <div>
//       <p>{advice}</p>
//       <button onClick={fetchAdvice}>Get New Advice</button>
//     </div>
//   );
// }

// export default Advice;
