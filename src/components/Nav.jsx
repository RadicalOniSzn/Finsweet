import React from "react";
import { Link } from "react-router-dom";
import "./nav.css";
import Button from "./Button";

const Nav = () => {
  
  const handleClick = () => {
    alert("Congratulations you have subscribed to our daily news letter");
  };

  return (
    <div className="nav-container">
      <div className="nav-left">
        <p>{`{Finsweet`}</p>
      </div>
      <div className="nav-right">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/blog" className="nav-link">
          Blog
        </Link>
        <Link to="/about" className="nav-link">
          About Us
        </Link>
        <Link to="/contact" className="nav-link">
          Contact Us
        </Link>
        <Button
          title="Subscribe"
          others="nav-button-background"
          handleClick={handleClick}
        />
      </div>
    </div>
  );
};

export default Nav;
