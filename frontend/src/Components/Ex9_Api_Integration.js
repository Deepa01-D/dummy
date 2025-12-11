// fetch 

// import React, { useState } from 'react';

// function AdviceApp() {

// const [advice,setadvice]=useState("")

// async function fetchAdvice(){

//     const res=await fetch("https://api.adviceslip.com/advice")//promises
//     const data=await res.json()//{"slip": { "id": 145, "advice": "Always the burrito."}}
//     setadvice(data.slip.advice)//Always the burrito.

// }
//   return (
//     <div>

//         <h1>Advice Generator</h1>
//         <button onClick={fetchAdvice} >Get Advice</button>
//         {advice}
     
//     </div>
//   );
// }

// export default AdviceApp;


//Axios


import React, { useState } from 'react';
import axios from 'axios';

function AdviceApp() {
  const [advice, setAdvice] = useState('');

  const fetchAdvice = async () => {
    
      const res = await axios.get('https://api.adviceslip.com/advice');
      const data = res.data; 
      setAdvice(data.slip.advice);
    
  };

  return (
    <div>
      <h1>Advice Generator</h1>
      <button onClick={fetchAdvice}>Get Advice</button>
      <p>{advice}</p>
    </div>
  );
}

export default AdviceApp;

