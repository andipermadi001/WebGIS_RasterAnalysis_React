export const fadeInDown = {
  hidden: { opacity: 0, y: -300 },
  show: { opacity: 1, y: 0, transition: { duration: 2 } },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 1 },
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};
