import React from 'react';
import { Carousel } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-wrapper">
      {/* Left Side - Static Text Content */}
      <div className="left-content">
        <h3>Welcome to our Website</h3>
        <p>Your gateway to powerful web apps built with React.</p>
        <button className="btn btn-primary mt-2" onClick={() => navigate('/about')}>
          Learn More
        </button>
      </div>

      {/* Right Side - Carousel */}
      <div className="right-carousel">
        <Carousel fade controls indicators interval={4000}>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-image"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbw5-P7Cf3Kv1oW-QOWBGG_KZWMMrg86ZmCfZP3SULgh7NMewxMEgkz19vq2Kuey3B_tg&usqp=CAU"
              alt="Slide 1"
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-image"
              src="https://cdn.hashnode.com/res/hashnode/image/upload/v1672769640688/13f04dd8-f7c0-4b5c-80f4-79979f211bbd.png"
              alt="Slide 2"
            />
          </Carousel.Item>
        </Carousel>
      </div>
    </div>
  );
}

export default Home;
