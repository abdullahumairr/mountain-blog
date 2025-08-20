import React from "react";
import logo from "./../assets/Images/logo.png";
import { FaPlus } from "react-icons/fa";
function Header() {
  return (
    <div className="flex justify-between items-center">
      <img src={logo} className="w-32" />
      <ul className="hidden md:flex gap-4 md:gap-14">
        <li className="hover:font-bold cursor-pointer">Home</li>
        <li className="hover:font-bold cursor-pointer">About Us</li>
        <li className="hover:font-bold cursor-pointer">Contact Us</li>
      </ul>
      <button className="bg-red-500 rounded-full text-white flex items-center text-sm">
        Join Us <FaPlus className="ml-3 text-[20px] w-3" />
      </button>
    </div>
  );
}

export default Header;
