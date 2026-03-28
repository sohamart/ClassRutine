import React from "react";
import NavItem from "./NavItem";


const Navbar = () => {
  return (
    <div className="w-65 p-8 rounded-br-2xl bg-black h-full">
      <div className=" mt-22 h-90 text-white space-y-4 ">
        <NavItem></NavItem>
      </div>
    </div>
  );
};

export default Navbar;
