import React from "react";

const Description = () => {
  return (
    <div className="flex flex-col justify-center !py-[5%] !px-[3rem]">
      <div className="flex w-full !justify-end">
        <div className="bg-yellow-400 w-[50%] h-5 "></div>
        <div className="bg-purple-950 w-[30%] h-5"></div>
      </div>
      <div className="bg-[#F4F0F8] !p-10 flex gap-5">
        <div className="w-[50%]">
          <p className="capitalize font-semibold !my-5">ABOUT US</p>
          <h2 className="text-5xl font-bold w-[90%]">
            We are a community of content writers who share their learnings
          </h2>
          <p className="text-[#6D6E76] !mt-5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="w-[50%]">
          <p className="capitalize font-semibold !my-5">Our mision</p>
          <h2 className="text-3xl font-semibold w-[90%]">Creating valuable content for creatives all around the world</h2>
          <p className="text-[#6D6E76] !mt-5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Description;