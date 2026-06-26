import bannerImg from "../assets/coffee-cover.jpg";
import appStoreImg from "../assets/app_store.png";
import playStoreImg from "../assets/play_store.png";
import { motion } from "framer-motion";

const BannerStyle = {
  backgroundImage: `url(${bannerImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "100%",
  width: "100%",
};

type Props = {};

const AppBanner = (props: Props) => {
  return (
    <div className="my-14">
      <div
        style={BannerStyle}
        className="sm:min-h-100 sm:flex sm:justify-end sm:items-center rounded-xl"
      >
        <div>
          <div className="space-y-6 max-w-xl mx-auto">
            <motion.h1
              className="text-2xl text-center sm:text-4xl font-semibold"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.2,
              }}
            >
              Download the app
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.3,
              }}
              className="text-center sm:px-20"
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos
              dolor veniam doloremque praesentium et ducimus omnis beatae itaque
              impedit accusamus.
            </motion.p>
          </div>
          <div className="flex justify-center items-center gap-4">
            <a href="#" className="max-w-37.5 sm:max-w-30 md:max-w-50">
              <motion.img
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.4,
                }}
                src={appStoreImg}
                alt=""
              />
            </a>
            <a href="#" className="max-w-37.5 sm:max-w-30 md:max-w-50">
              <motion.img
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.5,
                }}
                src={playStoreImg}
                alt=""
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppBanner;
