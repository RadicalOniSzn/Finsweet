import React, { useState } from "react";
import { Link } from "react-router-dom";


const ChooseCategory = () => {
  const [activeCat, setActiveCat] = useState("Startup");

  const catData = [
    {
      id: 1,
      image: "/Icon.png",
      title: "Business",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorum, modi.",
    },
    {
      id: 2,
      image: "/Icon (1).png",
      title: "Startup",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorum, modi.",
    },
    {
      id: 3,
      image: "/icon (2).png",
      title: "Economy",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorum, modi.",
    },
    {
      id: 4,
      image: "/technology.png",
      title: "Technology",
      description:
        "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolorum, modi.",
    },
  ];

  return (
    <>
      <div className="px-8 flex flex-col justify-center w-full">
        <p className="text-2xl font-semibold text-center">Choose A Category</p>

        <div className="grid grid-cols-4 gap-4 my-16">
          {catData.map((cat) => (
            <div
              className={`${
                cat.title == activeCat ? "bg-yellow-400" : "bg-white"
              } border border-gray-300 p-5 cursor-pointer`}
              onClick={() => setActiveCat(cat.title)}
            >
              <img
                src={cat.image}
                alt=""
                className="bg-yellow-100 rounded-lg"
              />
              <p className="text-2xl font-semibold my-2 ">{cat.title}</p>
              <p
                className={`${
                  cat.title == activeCat ? "text-black" : "text-gray-400"
                }`}
              >
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>


      <div className="grid grid-cols-4 gap-4 my-16">
          {catData.map((cat) => (
            <div
              className={`${
                cat.title == activeCat ? "bg-blue-600" : "bg-gray-100"
              }   cursor-pointer`}
              onClick={() => setActiveCat(cat.title)}
            >

              <Link className="text-xs my-2 ">{cat.title}</Link>
              <Link
                className={`${
                  cat.title == activeCat ? "text-white" : "text-gray-600"
                }`}
              >
               
              </Link>
            </div>
          ))}
        </div>
    </>
  );
};

export default ChooseCategory;
