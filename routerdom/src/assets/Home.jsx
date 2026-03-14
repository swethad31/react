import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Home() {

    const navigate = useNavigate()

    const handleClick=()=>{
        navigate("/about");
    }

  return (
  //  <div>
  //       <Link to="/about">Home</Link>
  //       <button onClick={handleClick} style={{margin:"10px"}}>About</button>
  // </div> 
    <>
      <h1 className="mb-4">Welcome to our Website!</h1>

      <p className='lead'>
        This is the homepage of our awesome react app.Navigate around using the menu or the buttons below to explore more!
      </p>

      <button onClick={handleClick} style={{margin:"10px"}} className='btn btn-primary'>About</button>
    </>
  );
}

export default Home;
// npm i react-router-dom
// npm install react-bootstrap bootstrap
// npm i bootstrap-icons