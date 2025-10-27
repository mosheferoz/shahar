import React, { useRef, useEffect } from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/web';
import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { Stars, Cloud } from '@react-three/drei';
import gsap from 'gsap';
import ContactForm from '../forms/ContactForm';

const AnimatedBackground = () => {
  return (
    <Canvas style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <Stars count={1000} depth={50} fade speed={1.5} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Cloud
        opacity={0.5}
        speed={0.4}
        width={10}
        depth={1.5}
        segments={20}
      />
    </Canvas>
  );
};

const Hero = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const titleSpring = useSpring({
    from: { opacity: 0, transform: 'translateY(50px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    delay: 200,
  });

  const subtitleSpring = useSpring({
    from: { opacity: 0, transform: 'translateY(30px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    delay: 600,
  });

  const formSpring = useSpring({
    from: { opacity: 0, transform: 'scale(0.9)' },
    to: { opacity: 1, transform: 'scale(1)' },
    delay: 1000,
  });

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.to('.hero-content', {
      y: 200,
      opacity: 0,
    });
  }, []);

  // URL for desktop and mobile images
  const desktopImage = '/static/media/exterior.d72519c31105e8b981f4.jpg';
  const mobileImage = require('../../assets/images/mobile.jpg');

  return (
    <Box
      ref={containerRef}
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(45deg, rgba(26,26,26,0.7) 0%, rgba(10,10,10,0.7) 100%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: {
            xs: `url(${mobileImage})`,  // Mobile image
            md: `url("${desktopImage}")`, // Desktop image
          },
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6,
          zIndex: 1,
        },
      }}
    >
      <AnimatedBackground />
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, py: 15 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7} className="hero-content">
            <animated.div style={titleSpring}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontWeight: 700,
                  mb: 2,
                  background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 20px rgba(212,175,55,0.1)',
                }}
              >
                הפכו את הבית שלכם
                <br />
                למושלם
              </Typography>
            </animated.div>

            <animated.div style={subtitleSpring}>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{
                  mb: 4,
                  maxWidth: 600,
                  lineHeight: 1.8,
                }}
              >
                שירותי צביעה מקצועיים ברמה הגבוהה ביותר, עם דגש על איכות, דיוק וניקיון.
                צוות מנוסה, חומרים איכותיים ותוצאות מושלמות.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, mb: 6 }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/contact')}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
                      border: '1px solid rgba(212,175,55,0.5)',
                      boxShadow: '0 4px 20px rgba(212,175,55,0.25)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #FFD700 30%, #D4AF37 90%)',
                        boxShadow: '0 6px 25px rgba(212,175,55,0.35)',
                      },
                    }}
                  >
                    קבל הצעת מחיר
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/projects')}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        borderColor: 'primary.light',
                        backgroundColor: 'rgba(212,175,55,0.1)',
                      },
                    }}
                  >
                    צפה בעבודות שלנו
                  </Button>
                </motion.div>
              </Box>
            </animated.div>
          </Grid>

          <Grid item xs={12} md={5}>
            <animated.div style={formSpring}>
              <Box
                sx={{
                  p: 4,
                  background: 'rgba(26, 26, 26, 0.6)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 4,
                  border: '1px solid rgba(212,175,55,0.1)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}
              >
                <Typography
                  variant="h5"
                  align="center"
                  gutterBottom
                  sx={{
                    color: 'primary.main',
                    mb: 3,
                  }}
                >
                  השאירו פרטים לקבלת הצעת מחיר
                </Typography>
                <ContactForm />
              </Box>
            </animated.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero; 