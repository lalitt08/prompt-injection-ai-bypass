import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Card = ({ 
  children, 
  className, 
  hover = false, 
  glow = false,
  ...props 
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : {}}
      className={clsx(
        'card p-6',
        glow && 'neon-border',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;