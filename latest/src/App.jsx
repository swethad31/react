import { useState } from 'react'

import './App.css'

function App() {
  /*const [text, setText] = useState()
  const handleAdd =(event) =>{
    setText(event.target.value)
  }

  return (
    <>
      <input type="text" onChange={handleAdd} value={text}  name="textbox"></input>
      <p>{text}</p>     
    </>
  )
}
*/
    const[colour,setColor]=useState('')
    const handleAdd=(event) =>{
      setColor(event.target.value)
    }
    return(
      <>
      
          <label>Select a  color: </label>
            <select onChange={handleAdd}>
              <option value="red">Red</option>
              <option value="blue">Blue</option>
              <option value="yellow">Yelow</option>
              <option value="green">Green</option>
            </select>
           
        <div  style={{backgroundColor:colour, height:'55px',width:'55px', border:'2px solid black'}}></div>
      </>
    )
  }
export default App
