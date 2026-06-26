import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaGoogle,
  FaPhone,
  FaTelegram,
} from "react-icons/fa";
import { FaMapLocation } from "react-icons/fa6";
import creditCards from "../assets/credit-cards.webp";

const Footer = () => {
  return (
    <div className="bg-linear-to-r from-[#f19509] to-[#e86f00] pl-8 pt-12 pb-8 text-white mt-30">
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* company detail */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold uppercase">Coders Cafe</h1>
            <p className="text-sm max-w-75">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Doloremque dicta fugit dignissimos ut nihil culpa!
            </p>
            <div>
              <p className="flex items-center gap-2">
                <FaPhone />
                +1 (234) 567-9999
              </p>
              <p className="flex items-center gap-2 mt-2">
                <FaMapLocation /> Noida, Uttar Pradesh
              </p>
            </div>
          </motion.div>

          {/* footer link */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold">Quick Link</h1>
            <div className="grid grid-cols-2 gap-3">
              {/* first column */}
              <div>
                <ul className="space-y-2">
                  <li>Home</li>
                  <li>About</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
              {/* second column */}
              <div>
                <ul className="space-y-2">
                  <li>Home</li>
                  <li>About</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* socmed link */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.6,
              delay: 0.6,
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold">Follow Us</h1>
            <div className="flex items-centergap-3">
              <FaFacebookF className="text-3xl hover:scale-105 duration-300" />
              <FaInstagram className="text-3xl hover:scale-105 duration-300" />
              <FaTelegram className="text-3xl hover:scale-105 duration-300" />
              <FaGoogle className="text-3xl hover:scale-105 duration-300" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Payment Methods</h1>
              <img src={creditCards} alt="" className="w-[80%]" />
            </div>
          </motion.div>
        </div>
        <p className="text-white text-center mt-8 pt-8 border-t-2">
          Copyright &copy; 2025 [Name]. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
