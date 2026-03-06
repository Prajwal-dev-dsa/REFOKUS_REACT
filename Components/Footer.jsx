import React from "react";

const Footer = () => {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-10 flex gap-32">
        <div className="basis-1/2">
          <h1 className="text-[11.5rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>
        <div className="basis-1/2 flex mt-5">
          <div className="basis-1/3">
            <div className="mb-10 text-zinc-200">
              <h4>Socials</h4>
              {["Instagram", "Twitter (x?)", "Linkedin"].map((item, idx) => {
                return (
                  <a href="" key={idx} className="block mt-3 text-zinc-500">
                    {item}
                  </a>
                );
              })}
            </div>
          </div>
          <div className="basis-1/3">
            <div className="mb-10 text-zinc-200">
              <h4>Socials</h4>
              {["Instagram", "Twitter (x?)", "Linkedin"].map((item, idx) => {
                return (
                  <a href="" key={idx} className="block mt-3 text-zinc-500">
                    {item}
                  </a>
                );
              })}
            </div>
          </div>
          <div className="basis-1/2 flex flex-col">
            <p className="text-right">
              Refokus is a pioneering digital agency driven by design and
              empowered by technology.
            </p>
            <img
              className="mt-15"
              src="https://cdn.prod.website-files.com/664dc8b6bc52b504509197e4/66bd4a1138d6a32addf4b6b2_premium_partner_badge_enterprise_blue.webp"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
