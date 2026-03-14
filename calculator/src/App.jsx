import React,{ useState } from 'react'
import './App.css'

function App() {
 const[value,setVal]= useState('');
  return (
    <div className="container">
      <div className="calc">
        <form action="">
          <div className="display">
            <div>
              <input type='text' value={value}></input>
            </div>
          </div>
          <div>
            <input type='button' value="AC" onClick={() => setVal(" ")}/>
            <input type='button' value="Del" onClick={() => setVal(value.slice(0,-1))}/>
            <input type='button' value="."onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="/"onClick={e => setVal(value + e.target.value)}/>
          </div>
          <div>
            <input type='button' value="7" onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="8"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="9"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="*"onClick={e => setVal(value + e.target.value)}/>
          </div>
          <div>
            <input type='button' value="4"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="5"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="6"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="+"onClick={e => setVal(value + e.target.value)}/>
          </div>
          <div>
            <input type='button' value="1"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="2"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="3"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="-"onClick={e => setVal(value + e.target.value)}/>
          </div>
          <div>
            <input type='button' value="0"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="00"onClick={e => setVal(value + e.target.value)}/>
            <input type='button' value="=" onClick={() => setVal(eval(value))}/>
            <input type='button' value="%"onClick={e => setVal(value + e.target.value)}/>
          </div>
        </form>    
      </div>
    </div>
  )
}

export default App
