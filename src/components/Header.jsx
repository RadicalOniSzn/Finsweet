import React from "react";
import Button from "./Button";

import "./header.css";

const Header = () => {
  const handleClick = () => {
    console.log("Button clicked");
  };
  return (
    <div className="header-container">
      <div className="header-wrapper">
        <p className="header-post-date">Posted on <span>startup</span></p>
        <h1>Step-by-step guide to choosing great font pairs</h1>
        <p className="header-post-time">By <span>James West</span> | May 23, 2022 </p>
        <p className="header-post-description">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident.
        </p>
        <Button
          title="Read More"
          icon={true}
          handleClick={handleClick}
          others="header-button"
        />
      </div>
    </div>
  );
};

export default Header;
