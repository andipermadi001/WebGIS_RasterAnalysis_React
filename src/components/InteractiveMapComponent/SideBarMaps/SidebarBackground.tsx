import { motion, Variants } from "framer-motion";

const sidebarVariants: Variants = {
  open: (height = 1000) => ({
    clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
    transition: {
      type: "spring",
      stiffness: 20,
      restDelta: 2,
    },
  }),
  closed: {
    clipPath: "circle(30px at 40px 40px)",
    transition: {
      delay: 0.3,
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
};

export default function SidebarBackground() {
  return <motion.div style={background} variants={sidebarVariants} />;
}

const background: React.CSSProperties = {
  backgroundColor: "#f5f5f5",
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  width: 300,
};
