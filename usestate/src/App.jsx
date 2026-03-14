import {useEffect,useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
 /* const handleAdd =() =>{
    console.log(count);
    setCount((currval) =>{
      return currval+1; //if we put currval++ then only to console currval it'll be applied and it disp
    })
  }*/

    useEffect(() => {
      // setTimeout(() => {
        // setCount((count) => count+1)
      // },1000);
    // },[]);

    console.log(`count changed: ${count}`);
    
    const interval = setInterval(() =>{
      setCount((prev)=>prev+1);
    },1000);
    return () => clearInterval(interval);
  },[]);
  return (
    <>
      <div>
        <h1>count: {count}</h1>
        {/* <button onClick={handleAdd}>Click</button> */}
      </div>
    
    </>
  )
}

export default App
