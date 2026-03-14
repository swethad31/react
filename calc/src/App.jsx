import React , { useState } from 'react';

function App(){
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [res,setRes] = useState(0);

  const handleInputChange = (event,setter) =>{
    setter(parseFloat(event.target.value) || 0);
  };

  const handleAdd = () =>{
    setRes(num1 + num2);
  };

  const handleSub =() =>{
    setRes(num1 - num2);
  };

  const handleMul =() =>{
    setRes(num1 * num2);
  };
  const handleDiv =() =>{
    setRes(num1 / num2);
  };

  return(
    <div>
      <input type='number'
      value={num1}
      onChange={(event) => handleInputChange(event,setNum1)}/>

      <input type='number'
      value={num2}
      onChange={(event) => handleInputChange(event,setNum2)}/>

      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSub}>Subtract</button>
      <button onClick={handleMul}>Multiply</button>
      <button onClick={handleDiv}>Divide</button>

      <p>Result:{res}</p>
    </div>
  );
}


export default App
