import React from 'react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="text-center">
      <h1 className="mb-4">About Us</h1>
      
      <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
        This is the <strong>About</strong> page of our React app. We aim to create clean, fast,
        and user-friendly web applications using the power of React and modern libraries like
        React-Bootstrap. Our mission is to help learners and developers build awesome web experiences.
      </p>

      <img 
        src="https://source.unsplash.com/800x300/?team,technology"
        alt="Team working on tech"
        className="img-fluid rounded shadow my-4"
      />

      <button className="btn btn-outline-primary" onClick={() => navigate('/')}>
        Go to Home
      </button>
    </div>
  );
}

export default About;
