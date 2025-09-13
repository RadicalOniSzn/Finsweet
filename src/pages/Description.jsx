import React from "react";

const Description = () => {
  return (
    <div className="my-5 flex flex-col justify-center !py-[5%] !px-[3rem]">
      <div className="flex  full-width justify-end">
        <div className="bg-yellow-400 w-[50%] h-5">
          <div className="bg-purple-950 w-[30%] h-5">
            <p>ABOUT US</p>
            <h2>
              We are a community of content writers who share their learnings
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="">
            <p>Our mision</p>
            <h2>
              Creating valuable content for creatives all around the world
            </h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
