import React, { useState } from "react";
import Product from "./Product";
import { motion } from "framer-motion";

const Products = () => {
  const products = [
    {
      title: "Arqitel",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga ipsa doloremque dolor soluta quisquam neque hic, nemo, vel eos atque aliquam molestiae, eligendi eius voluptatem!",
      live: true,
      case: false,
    },
    {
      title: "TTR",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga ipsa doloremque dolor soluta quisquam neque hic, nemo, vel eos atque aliquam molestiae, eligendi eius voluptatem!",
      live: true,
      case: false,
    },
    {
      title: "YIR 2022",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga ipsa doloremque dolor soluta quisquam neque hic, nemo, vel eos atque aliquam molestiae, eligendi eius voluptatem!",
      live: true,
      case: true,
    },
    {
      title: "Yahoo!",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga ipsa doloremque dolor soluta quisquam neque hic, nemo, vel eos atque aliquam molestiae, eligendi eius voluptatem!",
      live: true,
      case: true,
    },
  ];

  const [pos, setPos] = useState(0);
  const mover = (val) => {
    setPos(val * 23);
  };
  return (
    <div className="mt-32 relative">
      {products.map((elem, idx) => {
        return <Product key={idx} elem={elem} mover={mover} count={idx} />;
      })}
      <div className="absolute top-0 w-full h-full pointer-events-none">
        <motion.div
          initial={{ y: pos + "rem", x: "0%" }}
          animate={{ y: pos + "rem" }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
          className="window absolute w-[28rem] h-[23rem] left-[42%] -translate-x-[50%] overflow-hidden"
        >
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full"
          >
            <img
              className="h-full w-full object-cover"
              src="/public/images/image1.webp"
              alt=""
            />
          </motion.div>
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full"
          >
            <img
              className="h-full w-full object-cover"
              src="/public/images/image2.webp"
              alt=""
            />
          </motion.div>
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full"
          >
            <img
              className="h-full w-full object-cover"
              src="/public/images/image3.png"
              alt=""
            />
          </motion.div>
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full"
          >
            <img
              className="h-full w-full object-cover"
              src="/public/images/image4.webp"
              alt=""
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
