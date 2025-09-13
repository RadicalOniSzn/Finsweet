import React from "react";
import "./featured.css";
import FeaturedPost from "./FeaturedPost";
import PostImage from "../assets/featuredpost.png";
import { Link, useNavigate } from "react-router-dom";
import AllPostCard from "./AllPostCard";

const Featured = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/blog/1");
  };

  return (
    <div className="featured-container">
      <div className="featured-left">
        <h2>Featured Post</h2>
        <FeaturedPost image={PostImage} handleClick={handleClick} />
      </div>
      <div className="featured-right">
        <div className="featured-right-post">
          <h2>All Posts</h2>
          <Link to="/blog" className="post-link">
            View All
          </Link>
        </div>
        {[1, 2, 3].map((item) => (
          <div key={item} onClick={() => navigate(`/blog/${item}`)}>
            <AllPostCard />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;