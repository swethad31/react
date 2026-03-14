// import React from 'react';
import './App.css'
import Car from "./assets/Car";
import Prop from "./assets/prop";

 function App() {
  /*const shoot = () =>{
    alert("Great shot");
  }
 return(
   <button onClick={shoot}>Take the shot!</button>
 );
}

export default App
*/
// class components
/* 
class App extends React.Component{
  render(){
    return(
      <div>
      <h1>Swetha</h1>
      </div>
    )
      
  } */
  const carinfo= {color:"black",brand:"ford",model:"2008"};
  return (
    <div>
      <Prop color={carinfo.color} brand={carinfo.brand} model={carinfo.model} />
    </div>
  )
}
export default App


