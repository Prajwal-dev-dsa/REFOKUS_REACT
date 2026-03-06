import React from "react";
import { IoIosReturnRight } from "react-icons/io";

const Button = ({ title = "Get started" }) => {
  return (
    <div className="hover:cursor-pointer w-40 px-4 py-2 bg-zinc-100 flex items-center justify-between text-black rounded-full">
      <span className="text-sm font-medium">{title}</span>
      <IoIosReturnRight />
    </div>
  );
};

export default Button;
