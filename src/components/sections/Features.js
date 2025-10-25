import React, { useEffect, useRef } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { Canvas } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/web';
import BrushIcon from '@mui/icons-material/Brush';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import BuildIcon from '@mui/icons-material/Build';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const features = [
  {
    icon: BrushIcon,
    title: 'איכות ללא פשרות',
    description: 'שימוש בחומרים הטובים ביותר ובטכניקות המתקדמות ביותר בשוק',
  },
  {
    icon: AccessTimeIcon,
    title: 'עמידה בזמנים',
    description: 'מתחייבים לסיים כל פרויקט בזמן שנקבע, ללא עיכובים מיותרים',
  },
  {
    icon: StarIcon,
    title: 'אחריות מלאה',
    description: 'אחריות על כל עבודה למשך שנה, כולל תיקונים ללא עלות נוספת',
  },
  {
    icon: BuildIcon,
    title: 'צוות מקצועי',
    description: 'צוות מיומן עם ניסיון של שנים בתחום הצביעה המקצועית',
  },
  {
    icon: AutoAwesomeIcon,
    title: 'חומרים איכותיים',
    description: 'שימוש בצבעים איכותיים ובטוחים לשימוש',
  },
  {
    icon: SupportAgentIcon,
    title: 'שירות אישי',
    description: 'ליווי צמוד לאורך כל הפרויקט ומענה מהיר לכל שאלה',
  },
];

const FeatureIcon = ({ Icon }) => {
  const iconSpring = useSpring({
    from: { transform: 'scale(0.5) rotate(-20deg)', opacity: 0 },
    to: { transform: 'scale(1) rotate(0deg)', opacity: 1 },
    config: { tension: 200, friction: 15 },
  });

  return (
    <animated.div style={iconSpring}>
      <Box
        sx={{
          width: 80,
          height: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '20px',
          background: 'linear-gradient(45deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.2) 100%)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(212,175,55,0.2)',
          mb: 3,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 10px 20px rgba(212,175,55,0.15)',
            background: 'linear-gradient(45deg, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.3) 100%)',
          },
        }}
      >
        <Icon sx={{ fontSize: 40, color: 'primary.main' }} />
      </Box>
    </animated.div>
  );
};

const FeatureCard = ({ feature, index }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: index * 0.1 },
      });
    }
  }, [controls, inView, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={controls}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      <Box
        sx={{
          p: 4,
          height: '100%',
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          border: '1px solid rgba(212,175,55,0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            background: 'rgba(26, 26, 26, 0.8)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
        }}
      >
        <FeatureIcon Icon={feature.icon} />
        <Typography
          variant="h5"
          gutterBottom
          sx={{
            color: 'primary.main',
            fontWeight: 600,
            mb: 2,
          }}
        >
          {feature.title}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.8 }}
        >
          {feature.description}
        </Typography>
      </Box>
    </motion.div>
  );
};

const Features = () => {
  const containerRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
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
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box ref={ref} sx={{ textAlign: 'center', mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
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
              למה לבחור בנו?
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 800, mx: 'auto', mb: 8 }}
            >
              אנחנו מחויבים לספק את השירות הטוב ביותר, עם דגש על איכות, מקצועיות ושביעות רצון מלאה
            </Typography>
          </motion.div>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <FeatureCard feature={feature} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Features; 