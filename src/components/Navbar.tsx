import { motion } from "framer-motion";
import { IoMenuOutline } from "react-icons/io5";

type Props = {
  sidebar: boolean;
  setSidebar: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ sidebar, setSidebar }: Props) => {
  return (
    <div className="absolute top-0 left-0 w-full pt-4 text-white z-20 px-8 ">
      <div>
        <div className="flex justify-between items-center">
          {/* logo */}
          <motion.h1
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.2,
            }}
            className="text-2xl font-semibold uppercase"
          >
            <span className="text-[#f19509]">Coders</span>Coffee
          </motion.h1>

          {/* hamburger menu */}
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.2,
            }}
            className="mr-15"
            onClick={() => setSidebar(!sidebar)}
          >
            <IoMenuOutline className="text-3xl cursor-pointer" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
