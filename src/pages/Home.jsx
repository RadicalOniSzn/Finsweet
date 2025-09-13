import React from "react";
import Nav from "../components/Nav";
import Header from "../components/Header";
import Featured from "../components/Featured";

import "./home.css";
import Description from "../components/Description";
import ChooseCategory from "../components/ChooseCategory";
import Button from "../components/Button";

const Home = () => {
  return (
    <div>
      <Nav />
      <Header />
      <Featured />
      <Description />
      <ChooseCategory />
      {/***Simple Idea session */}
      <div className="h-[80vh] w-full px-8 flex mb-8">
        <div className="w-[70%]">
          <img src="/group.png" alt="" className="w-full h-full" />
        </div>
        <div className="w-[50%] bg-white p-10 -ml-[30%] mt-[10%]">
          <p className="uppercase mb-5">Why we started </p>
          <h2 className="font-semibold text-3xl">It started out as a simple idea and evolved into our passion</h2>
          <p className="my-5 text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip.
          </p>
          <Button
            title="Read More"
            icon={true}
            handleClick={() => console.log("clicked")}
            others="header-button"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;