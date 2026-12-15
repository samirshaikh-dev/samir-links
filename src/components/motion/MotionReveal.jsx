"use client";

import { MotionConfig, motion } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1];

const listVariants = {
  hidden: {},
  visible: (delayChildren = 0) => ({
    transition: {
      delayChildren,
      staggerChildren: 0.065,
    },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 28,
      mass: 0.8,
    },
  },
};

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function FadeUp({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay,
        ease: EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealList({ children, delay = 0, className = "" }) {
  return (
    <motion.ul
      variants={listVariants}
      custom={delay}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.ul>
  );
}

export function RevealItem({ children, className = "" }) {
  return (
    <motion.li variants={cardVariants} className={className}>
      {children}
    </motion.li>
  );
}

export function TactileLink({ children, className = "", ...props }) {
  return (
    <motion.a
      {...props}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 520, damping: 28 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
