import React from "react";
import { IoIosArrowForward } from "react-icons/io";

import "./button.css";
const Button = ({ others, title, icon = false, handleClick }) => {
  return (
    <div className={`main-button ${others}`} onClick={handleClick}>
      {title}
      {icon ? <IoIosArrowForward /> : ""}
    </div>
  );
};

export default Button;