import React, { useState } from "react";
import banner from "./../assets/Images/banner.jpg";
import { IoSearchOutline } from "react-icons/io5";

function Search({ selectedTag }) {
  const tags = [
    {
      id: 1,
      name: "MT.GEDE",
    },
    {
      id: 2,
      name: "MT.MERBABU",
    },
    {
      id: 3,
      name: "MT.RINJANI",
    },
    {
      id: 4,
      name: "MT.KERINCI",
    },
    {
      id: 5,
      name: "MT.SLAMET",
    },
  ];

  
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="flex justify-center mt-8 flex-col px-[70px] md:px-80">
      <img src={banner} className="rounded-2xl h-80 w-2xl" />
      <div
        className="bg-white shadow-lg p-3
       rounded-lg mt-[-20px] mx-[23%] flex items-center"
      >
        <IoSearchOutline
          className="text-[20px]
             text-gray-400"
        />
        <input
          type="text"
          placeholder="Search"
          className="outline-none ml-2 w-full"
        />
      </div>
      <div
        className="flex gap-10 justify-center
       mt-5"
      >
        {tags.map((item, index) => (
          <ul
            key={item.id}
            onClick={() => {
              setActiveIndex(index);
              selectedTag(item.name);
            }}
            className={`${
              index == activeIndex ? "bg-[#0000009d] text-white" : null
            } p-1 pb-2 rounded-sm
                md:rounded-full cursor-pointer md:px-4
                hover:scale-110 hover:border-[1px] 
                border-[#0000009d] transition-all duration-100 ease-in-out`}
          >
            <li className="line-clamp-1 ">{item.name}</li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Search;
