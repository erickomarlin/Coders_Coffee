import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import BgImage from "../assets/bg-slate.png";
import Black from "../assets/black.png";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { useState } from "react";

const bgImage = {
  backgroundImage: `url(${BgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

// primary: #f19509;
// primaryDark: #e86f00;
// lightOrang: #f1dabf;
// darkGray: #1a1f25;
// lightGray: #272c35;

const Hero = () => {
  const [sidebar, setSidebar] = useState(false);

  return (
    <main style={bgImage} className="min-h-screen w-full">
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center">
        <div id="container" className="absolute top-0 left-0 w-full z-30">
          <Navbar sidebar={sidebar} setSidebar={setSidebar} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center">
            <div className="text-[#f1dabf] mt-20 md:mt-0 p-4 space-y-8 ">
              <motion.h1
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 5,
                  delay: 0.2,
                }}
                className=" text-6xl lg:pt-20 font-bold leading-tight ml-12"
              >
                Blvck <br />
                Tumbler
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.4,
                }}
                className="relative"
              >
                <div className="relative z-10 space-y-4 ml-8 lg:mt-30">
                  <h1 className="text-xl">Black Lifestyle Lovers,</h1>
                  <h1 className="text-sm opacity-55 leading-tight">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Provident explicabo accusantium reiciendis voluptatem
                    facilis pariatur asperiores architecto. Qui, explicabo ipsa
                    vitae maxime dolor quo suscipit cupiditate a nostrum eos?
                    Praesentium?
                  </h1>
                </div>
                <div className="absolute -top-6 -right-10 w-62.5 h-47.5 bg-gray-700/25"></div>
              </motion.div>
            </div>
            <div className="relative">
              <motion.img
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.3,
                }}
                src={Black}
                alt=""
                className="relative z-40 h-65 md:h-120 md:top-60"
              />
              {/* orange ring */}
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.35,
                }}
                className="h-20 w-20 absolute top-7 -right-6 md:top-75 md:w-30 md:h-30 border-[#f19509] border-10 rounded-full z-10"
              ></motion.div>

              {/* big text */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.35,
                }}
                className="absolute -top-90 left-40 md:top-10 md:-left-10 lg:left-55"
              >
                <h1 className="text-8xl scale-150  font-bold text-[#1a1f25]/40 leading-none mt-12">
                  Blvck Tumbler
                </h1>
              </motion.div>
            </div>
            {/* third div */}
            {/* <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.4,
              }}
              className="text-[#f1dabf] mt-25 md:mt-0 p-4 space-y-28 invisible md:visible"
            >
              <h1 className="opacity-0 text-7xl font-bold leading-tight ml-14 text">
                Blvck Tumbler
              </h1>
              <div className="relative">
                <div className="relative z-10 space-y-4">
                  <h1 className="text-2xl">Black Tumbler</h1>
                  <h1 className="text-sm opacity-55 leading-loose">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Voluptatibus ipsum saepe nesciunt quae magni qui?
                  </h1>
                </div>
                <div className="absolute -top-6 -right-10 w-62.5 h-47.5 bg-[#1a1f25]/50"></div>
              </div>
            </motion.div> */}
          </div>
        </div>

        {/* sidebar */}

        {sidebar && (
          <motion.div
            initial={{ x: "100%" }}
            whileInView={{ x: 0 }}
            className="absolute top-0 right-0 w:20 lg:w-35 h-full bg-linear-to-b from-[#f19509]/80 to-[#e86f00]/80 backdrop-blur-sm z-10"
          >
            <div className="w-full h-full flex justify-center items-center gap-6 text-white">
              {/* line */}
              <div className="w-0.5 h-17.5 bg-white"></div>
              {/* icons */}
              <div className="flex flex-col justify-between gap-4 items-center">
                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaFacebookF className="text-2xl" />
                </div>
                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaTwitter className="text-2xl" />
                </div>

                <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                  <FaInstagram className="text-2xl" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </section>
    </main>
  );
};

export default Hero;
