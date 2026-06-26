import WorldMap from "../assets/world-map.png";
import { motion } from "framer-motion";

const WhereToBuy = () => {
  return (
    <div className="my-36 ml-20">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center">
        {/* form */}
        <div className="space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            className="text-4xl font-bold text-[#1a1f25] font-serif"
          >
            Buy Our Products Anywhere
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-4"
          >
            <input
              type="text"
              placeholder="Name"
              className="w-full lg:w-37.5 px-4 py-2 border border-gray-400 rounded-md "
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border border-gray-400 rounded-md"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <input
              type="text"
              placeholder="Country"
              className="px-4 py-2 border border-gray-400 rounded-md w-full lg:w-37.5"
            />
            <input
              type="email"
              placeholder="Zipcode"
              className="w-full px-4 py-2 border border-gray-400 rounded-md lg:w-37.5"
            />
          </motion.div>
          <motion.button
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-[#f19509] text-white px-4 py-2 rounded-md hover:bg-[#e86f00] duration-200 w-full"
          >
            Order Now
          </motion.button>
        </div>

        {/* map */}
        <div className="col-span-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 1,
            }}
            src={WorldMap}
            alt=""
            className="w-full sm:w-125 mx-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default WhereToBuy;
