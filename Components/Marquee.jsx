import { motion } from "framer-motion";
import React from "react";

function Marquee({ url, direction }) {
  return (
    <div className="flex invert w-full overflow-hidden">
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0%" }}
        transition={{ ease: "linear", duration: 15, repeat: Infinity }}
        className="flex flex-shrink-0 gap-40 py-10 pr-40"
      >
        {url.map((link, idx) => {
          return <img key={idx} src={link} />;
        })}
      </motion.div>
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0%" }}
        transition={{ ease: "linear", duration: 15, repeat: Infinity }}
        className="flex flex-shrink-0 gap-40 py-10 pr-40"
      >
        {url.map((link, idx) => {
          return <img key={idx} src={link} />;
        })}
      </motion.div>
    </div>
  );
}

export default Marquee;
