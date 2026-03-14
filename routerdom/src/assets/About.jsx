import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {

    const navigate = useNavigate();

    const handleClick=()=>{
        navigate("/");
    }

  return (
    // <div>
    //     About page
    //     <button onClick={handleClick}>Go to Home</button>
    // </div>

    <>
      <h1 className="mb-4">About us</h1>

      <p className='lead'>
      This is the About page of our React app. We aim to create clean, fast, and user-friendly web applications using the power of React and modern libraries like React-Bootstrap.
      </p>

      <button onClick={handleClick} className='btn btn-primary'>go to home</button>
    </>
  );
}

export default About