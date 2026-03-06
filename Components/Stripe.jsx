import React from "react";

function Stripe({ elem }) {
  return (
    <div className="w-[15%] h-12 flex items-center justify-center border-zinc-500 px-10 py-4 border-[1.2px] ">
      <img className="invert" src={elem.url} alt="" />
    </div>
  );
}

export default Stripe;
