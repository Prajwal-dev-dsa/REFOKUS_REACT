import React from "react";
import Button from "./Button";

const Navbar = () => {
  return (
    <div className="max-w-screen-xl mx-auto py-6 text-white flex justify-between border-b-[1px] border-zinc-500 items-center">
      <div className="nleft flex items-center">
        <img
          className="h-5 invert"
          src="https://assets.website-files.com/5dbfbe5b9bf13e1ebb54e91f/60524e07591b9057c241c060_refokus-logo-black.svg"
          alt=""
        />
        <div className="links flex gap-14 ml-20">
          {["Home", "Work", "Culture", "", "News"].map((elem, idx) =>
            elem.length === 0 ? (
              <span key={idx} className="w-[2px] h-8 bg-zinc-700"></span>
            ) : (
              <a key={idx} href="#" className="flex items-center gap-1">
                {idx === 1 && (
                  <span
                    style={{ boxShadow: "0 0 0.45em #00ff19" }}
                    className="inline-block bg-green-400 w-1 h-1 rounded-full"
                  ></span>
                )}
                {elem}
              </a>
            ),
          )}
        </div>
      </div>
      <Button />
    </div>
  );
};

export default Navbar;
