import React, { useRef, useEffect } from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import PhoneIcon from '@mui/icons-material/Phone';
import CollectionsIcon from '@mui/icons-material/Collections';

const AnimatedBackground = () => (
  <Canvas style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
    <Stars count={1000} depth={50} fade speed={1.5} />
    <ambientLight intensity={0.5} />
    <pointLight position={[10, 10, 10]} />
  </Canvas>
);

const CallToAction = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        {
          backgroundPosition: '0% 0%',
        },
        {
          backgroundPosition: '100% 100%',
          duration: 20,
          repeat: -1,
          ease: 'none',
        }
      );
    }
  }, []);

  const titleSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    config: { tension: 300, friction: 20 },
  });

  const buttonSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(0.8)',
    config: { tension: 200, friction: 15 },
    delay: 200,
  });

  return (
    <Box
      ref={containerRef}
      sx={{
        py: 15,
        background: 'linear-gradient(180deg, rgba(10,10,10,1) 0%, rgba(26,26,26,1) 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("/images/pattern.png")',
          opacity: 0.05,
          zIndex: 1,
        },
      }}
    >
      <AnimatedBackground />
      
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={4} alignItems="center" justifyContent="center">
          <Grid item xs={12} md={8}>
            <Box ref={ref} sx={{ textAlign: 'center' }}>
              <animated.div style={titleSpring}>
                <Typography
                  variant="h2"
                  gutterBottom
                  sx={{
                    mb: 2,
                    background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textShadow: '0 0 20px rgba(212,175,55,0.1)',
                  }}
                >
                  מוכנים לשדרג את הבית שלכם?
                </Typography>
                <Typography
                  variant="h5"
                  color="text.secondary"
                  sx={{ maxWidth: 800, mx: 'auto', mb: 6 }}
                >
                  צרו איתנו קשר עכשיו לקבלת הצעת מחיר חינם וללא התחייבות
                </Typography>
              </animated.div>

              <Box
                sx={{
                  display: 'flex',
                  gap: 3,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <animated.div style={buttonSpring}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/contact')}
                    startIcon={<PhoneIcon />}
                    sx={{
                      py: 2,
                      px: 4,
                      fontSize: '1.1rem',
                      background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
                      border: '1px solid rgba(212,175,55,0.5)',
                      boxShadow: '0 8px 32px rgba(212,175,55,0.2)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #FFD700 30%, #D4AF37 90%)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 40px rgba(212,175,55,0.3)',
                      },
                    }}
                  >
                    צור קשר עכשיו
                  </Button>
                </animated.div>

                <animated.div style={buttonSpring}>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate('/projects')}
                    startIcon={<CollectionsIcon />}
                    sx={{
                      py: 2,
                      px: 4,
                      fontSize: '1.1rem',
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      '&:hover': {
                        borderColor: 'primary.light',
                        backgroundColor: 'rgba(212,175,55,0.1)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    צפה בעבודות שלנו
                  </Button>
                </animated.div>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CallToAction; 