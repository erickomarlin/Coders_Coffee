import { motion } from "framer-motion";
import Coffee1 from "../assets/coffee1.png";
import Coffee2 from "../assets/coffee2.jpg";
import Coffee3 from "../assets/coffee3.png";

interface ServiceItem {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

const servicesData: ServiceItem[] = [
  {
    id: 1,
    image: Coffee1,
    title: "Black Coffee",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, quam.",
  },
  {
    id: 2,
    image: Coffee2,
    title: "Hot Coffee",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, quam.",
  },
  {
    id: 3,
    image: Coffee3,
    title: "Cold Coffee",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, quam.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 10,
      ease: "easeInOut",
    },
  },
} as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,

    transition: {
      delay: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const Services = () => {
  return (
    <div className="container mx-auto px-6 my-16 space-y-12">
      {/* header */}
      <div className="text-center max-w-lg mx-auto space-y-2">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 10,
            delay: 0.2,
          }}
          className="text-3xl md:text-4xl font-bold text-[#272c35]"
        >
          Fresh and <span className="text-[#f19509]">Tasty Coffee</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 10,
            delay: 0.2,
          }}
          className="text-sm opacity-50"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis
          dolorem, architecto aspernatur voluptas doloremque minima labore sit
          maxime cumque distinctio.
        </motion.p>
      </div>

      {/* card */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
      >
        {servicesData.map((service) => (
          <motion.div
            key={service.id}
            variants={cardVariants}
            className="text-center p-4 space-y-6"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-70 h-50 max-w-50 mx-auto hover:scale-110 duration-300 cursor-pointer"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-[#f19509] ">
                {service.title}
              </h1>
              <p className="text-[#1a1f25]">{service.subtitle}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
