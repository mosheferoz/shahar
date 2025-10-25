import React, { useRef, useEffect } from 'react';
import { Box, Container, Typography, Grid, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import gsap from 'gsap';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BrushIcon from '@mui/icons-material/Brush';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import ColorLensIcon from '@mui/icons-material/ColorLens';

// Import images
import interiorImg from '../../assets/images/interior.png';
import exteriorImg from '../../assets/images/exterior.jpg';
import decorativeImg from '../../assets/images/decorative.jpg';

const services = [
  {
    id: 'interior',
    icon: BrushIcon,
    title: 'צביעת פנים',
    description: 'שירותי צביעה מקצועיים לחללים פנימיים',
    image: interiorImg,
    features: [
      'צביעת קירות וטקסטורות מיוחדות',
      'צביעת תקרות ומשקופים',
      'תיקוני טיח וצבע',
      'הכנת משטחים לצביעה',
      'צביעה אנטי בקטריאלית',
    ],
  },
  {
    id: 'exterior',
    icon: FormatPaintIcon,
    title: 'צביעת חוץ',
    description: 'צביעה מקצועית של חזיתות מבנים',
    image: exteriorImg,
    features: [
      'צביעת חזיתות מבנים',
      'צביעה עמידה בתנאי מזג אוויר',
      'איטום וצביעת גגות',
      'טיפול בסדקים ורטיבות',
      'שיקום בטונים',
    ],
  },
  {
    id: 'decorative',
    icon: ColorLensIcon,
    title: 'צביעה דקורטיבית',
    description: 'טכניקות צביעה מיוחדות ואפקטים ייחודיים',
    image: decorativeImg,
    features: [
      'אפקטים דקורטיביים מיוחדים',
      'ציורי קיר אומנותיים',
      'טפטים וטקסטורות',
      'צביעת רהיטים',
      'עיצוב מותאם אישית',
    ],
  },
];

const ServiceCard = ({ service, index }) => {
  const navigate = useNavigate();
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const cardSpring = useSpring({
    from: { opacity: 0, transform: 'scale(0.9)' },
    to: { opacity: 1, transform: 'scale(1)' },
    delay: index * 200,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const Icon = service.icon;

  return (
    <animated.div style={cardSpring}>
      <Box
        ref={ref}
        sx={{
          height: '100%',
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          border: '1px solid rgba(212,175,55,0.1)',
          overflow: 'hidden',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-10px)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
            border: '1px solid rgba(212,175,55,0.3)',
          },
        }}
      >
        <Box
          sx={{
            height: 240,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)',
              zIndex: 1,
            },
          }}
        >
          <Box
            component="img"
            src={service.image}
            alt={service.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 20,
              right: 20,
              zIndex: 2,
              width: 60,
              height: 60,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(212,175,55,0.9)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            }}
          >
            <Icon sx={{ fontSize: 30, color: '#000' }} />
          </Box>
        </Box>

        <Box sx={{ p: 4 }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              mb: 2,
            }}
          >
            {service.title}
          </Typography>
          
          <Typography
            variant="body1"
            color="text.secondary"
            paragraph
            sx={{ mb: 3 }}
          >
            {service.description}
          </Typography>

          <List>
            {service.features.map((feature, idx) => (
              <ListItem key={idx} sx={{ p: 0, mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText
                  primary={feature}
                  sx={{
                    '& .MuiListItemText-primary': {
                      color: 'text.secondary',
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>

          <Button
            variant="contained"
            fullWidth
            onClick={() => navigate(`/services/${service.id}`)}
            sx={{
              mt: 3,
              py: 1.5,
              background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
              border: '1px solid rgba(212,175,55,0.5)',
              boxShadow: '0 4px 20px rgba(212,175,55,0.25)',
              '&:hover': {
                background: 'linear-gradient(45deg, #FFD700 30%, #D4AF37 90%)',
                boxShadow: '0 6px 25px rgba(212,175,55,0.35)',
              },
            }}
          >
            למידע נוסף
          </Button>
        </Box>
      </Box>
    </animated.div>
  );
};

const Services = () => {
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
        background: 'linear-gradient(180deg, rgba(26,26,26,1) 0%, rgba(10,10,10,1) 100%)',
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
              השירותים שלנו
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 800, mx: 'auto', mb: 8 }}
            >
              מגוון פתרונות צביעה מקצועיים המותאמים לצרכים שלכם
            </Typography>
          </motion.div>
        </Box>

        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={service.id}>
              <ServiceCard service={service} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Services; 