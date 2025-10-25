import React from 'react';
import { Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/images/image.png';

const Logo = ({ height = 60 }) => {
  return (
    <Link to="/" style={{ textDecoration: 'none' }}>
      <motion.div
        whileHover={{ 
          scale: 1.03,
          filter: 'brightness(1.1)',
        }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 10
        }}
      >
        <Box
          component="img"
          src={logo}
          alt="Color of Heaven Logo"
          sx={{
            height: height,
            width: 'auto',
            borderRadius: '12px',
            filter: 'drop-shadow(0 4px 12px rgba(212, 175, 55, 0.15))',
            transition: 'all 0.3s ease-in-out',
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: '12px',
              background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0) 70%)',
              opacity: 0,
              transition: 'opacity 0.3s ease-in-out',
            },
            '&:hover': {
              filter: 'drop-shadow(0 8px 16px rgba(212, 175, 55, 0.25))',
              '&::after': {
                opacity: 1,
              }
            },
          }}
        />
      </motion.div>
    </Link>
  );
};

export default Logo; 