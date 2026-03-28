import React, { useState } from "react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";
import NavItem from "./NavItem";


const NavMobile = () => {
  const [navopen, setnavopen] = useState(false);

  const NavHandel = () => {
    setnavopen(!navopen);
  };
  return (
    <>
      <div
        className={`w-10 bg-black rounded-r-2xl absolute top-8  flex justify-center items-center h-10
    transform transition-transform duration-300 delay-400 ease-in z-40
      ${!navopen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button onClick={NavHandel} className=" mr-1 cursor-pointer">
          <Menu className="text-center" color="#ffffff" />
        </button>
      </div>

      <div
        className={` p-12 fixed top-0 left-0 h-screen w-screen bg-black 
        transform transition-transform duration-400 ease-in z-40
        ${navopen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="w-10 bg-white rounded-l-2xl absolute top-8 right-0  flex justify-center items-center h-10">
          <button onClick={NavHandel} className=" mr-1 cursor-pointer">
            <X color="#000000" />
          </button>
        </div>
        <div className="navitem  text-white w-full h-4/5 mt-12  space-y-9 ">
          <NavItem NavHandel={NavHandel}></NavItem>
        </div>
      </div>
    </>
  );
};

export default NavMobile;
