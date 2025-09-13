import React from "react";

import "./featured.css";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
const FeaturedPost = ({image, date, title, description, handleClick}) => {

  return (
    <div className="featured-post-wrapper">
      <img src={image} alt="" />
      <p className="featured-post-date">{date}</p>
      <h3>
       {title}
      </h3>
      <p className="featured-post-description">
        {description}
      </p>
      <Button
        others="header-button"
        icon={true}
        title="Read More"
        handleClick={handleClick}
      />
    </div>
  );
};

export default FeaturedPost;