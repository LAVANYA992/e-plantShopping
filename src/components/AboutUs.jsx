import React from "react";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <div>
      <h1>Paradise Nursery</h1>
      <p>Welcome to our online plant store.</p>
      <Link to="/products">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

export default AboutUs;