import React, { useState, useRef, createContext, useContext } from 'react';
// import { useRef } from 'react';
// import { useContext } from 'react';


const UserContext = createContext();
function Context() {
  const [user, setUser] = useState("Swetha");
  // let user = "Swetha"

  



  return (
    <UserContext.Provider value={user}>
      <>
        {/* <input type="text" ref={ref} /> */}
        {/* <button onClick={disp}>Click</button> */}
        <h1>Hello </h1>
        <Component2 />
        </>
     </UserContext.Provider>
  );
}

function Component2() {
  return(
    <>
    <h1>Component 2</h1>
    <Component3 />
    </>
  );
}

function Component3(){
  const user = useContext(UserContext)
  return(
    <>
    <h1>Component 3{user} </h1>
    <Component4 />
    </>
  );
}

function Component4(){
  return(
    <>
    <h1>Component 4</h1>
    <Component5 />
    </>
  );
}
function Component5(){
  const user = useContext(UserContext);
  return(
    <>
    <h1>Component 5</h1>
    <h1>{user}</h1>
    </>
  );
}


export default Context;

