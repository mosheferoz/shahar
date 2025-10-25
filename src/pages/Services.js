import React, { useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import BrushIcon from '@mui/icons-material/Brush';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import interiorImg from '../assets/images/interior.png';
import exteriorImg from '../assets/images/exterior.jpg';
import decorativeImg from '../assets/images/decorative.jpg';
const AnimatedBackground = () => (
  <Canvas style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
    <Stars count={1000} depth={50} fade speed={1.5} />
    <ambientLight intensity={0.5} />
    <pointLight position={[10, 10, 10]} />
  </Canvas>
);

const services = [
  {
    id: 'interior',
    title: 'צביעת פנים',
    icon: BrushIcon,
    description: 'שירותי צביעה מקצועיים לחללים פנימיים',
    longDescription: 'אנו מתמחים בצביעת חללים פנימיים תוך שימוש בטכניקות מתקדמות וחומרים איכותיים. הצוות המקצועי שלנו מקפיד על כל פרט ופרט להשגת התוצאה המושלמת.',
    features: [
      'צביעה אנטי בקטריאלית',
      'צביעת קירות וטיפול בסדקים',
      'צביעת תקרות ומשקופים',
      'צביעה דקורטיבית',
      'תיקוני טיח וצבע',
      'צביעת חדרים רטובים',
    ],
    process: [
      'פגישת ייעוץ והערכת צרכים',
      'הכנת השטח וניקוי יסודי',
      'תיקוני טיח ושפכטל',
      'צביעת שכבת יסוד',
      'צביעת שכבה סופית',
      'ביקורת איכות וניקיון',
    ],
    image: interiorImg,
  },
  {
    id: 'exterior',
    title: 'צביעת חוץ',
    icon: FormatPaintIcon,
    description: 'צביעה מקצועית של חזיתות מבנים',
    longDescription: 'אנו מספקים שירותי צביעת חוץ מקצועיים עם דגש על עמידות לאורך זמן ואסתטיקה. אנו משתמשים בחומרים עמידים במיוחד המותאמים לתנאי מזג האוויר בישראל.',
    features: [
      'צביעת חזיתות מבנים',
      'טיפול בסדקים וחדירת מים',
      'שיקום בטונים',
      'צביעה עמידה בתנאי מזג אוויר',
      'איטום קירות חיצוניים',
      'צביעת מרפסות וגגות',
    ],
    process: [
      'סקר מבנה מקיף',
      'ניקוי בלחץ מים',
      'תיקוני בטון ואיטום',
      'צביעת שכבת יסוד',
      'צביעת שכבה סופית',
      'בדיקת איכות מקיפה',
    ],
    image: exteriorImg,
  },
  {
    id: 'decorative',
    title: 'צביעה דקורטיבית',
    icon: ColorLensIcon,
    description: 'טכניקות צביעה מיוחדות ואפקטים ייחודיים',
    longDescription: 'אנו מציעים מגוון רחב של טכניקות צביעה דקורטיביות ליצירת אפקטים מיוחדים וייחודיים. הצוות שלנו מומחה ביצירת טקסטורות וצביעה אומנותית.',
    features: [
      'ציורי קיר אומנותיים',
      'אפקטים דקורטיביים',
      'טקסטורות מיוחדות',
      'צביעה בטכניקות מתקדמות',
      'עיצוב מותאם אישית',
      'שילוב חומרים מיוחדים',
    ],
    process: [
      'פגישת תכנון ועיצוב',
      'הכנת דוגמאות',
      'בחירת צבעים וטקסטורות',
      'יצירת האפקט הבסיסי',
      'עיבוד פרטים ואפקטים',
      'גימור והגנה',
    ],
    image: decorativeImg,
  },
];

const ServiceCard = ({ service, index }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    delay: index * 100,
    config: { tension: 300, friction: 20 },
  });

  const navigate = useNavigate();

  return (
    <animated.div style={springProps} ref={ref}>
      <Card
        sx={{
          height: '100%',
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(212,175,55,0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-10px)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '15px',
                background: 'linear-gradient(45deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.2) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(212,175,55,0.2)',
                mr: 2,
              }}
            >
              <service.icon sx={{ fontSize: 30, color: 'primary.main' }} />
            </Box>
            <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 600 }}>
              {service.title}
            </Typography>
          </Box>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
            {service.description}
          </Typography>

          <List sx={{ mb: 3 }}>
            {service.features.slice(0, 3).map((feature, index) => (
              <ListItem key={index} sx={{ px: 0 }}>
                <ListItemIcon>
                  <CheckCircleIcon sx={{ color: 'primary.main' }} />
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
            variant="outlined"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate(`/services/${service.id}`)}
            sx={{
              borderColor: 'primary.main',
              color: 'primary.main',
              '&:hover': {
                borderColor: 'primary.light',
                backgroundColor: 'rgba(212,175,55,0.1)',
              },
            }}
          >
            קרא עוד
          </Button>
        </CardContent>
      </Card>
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

  const titleSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    config: { tension: 300, friction: 20 },
  });

  return (
    <>
      <Helmet>
        <title>שירותים - Color of Heaven | צביעה מקצועית</title>
        <meta
          name="description"
          content="שירותי צביעה מקצועיים לבית ולעסק - צביעת פנים, צביעת חוץ וצביעה דקורטיבית"
        />
      </Helmet>

      <Box
        ref={containerRef}
        sx={{
          minHeight: '100vh',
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
          <Box ref={ref} sx={{ textAlign: 'center', mb: 10 }}>
            <animated.div style={titleSpring}>
              <Typography
                variant="h1"
                gutterBottom
                sx={{
                  mb: 2,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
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
                sx={{ maxWidth: 800, mx: 'auto', mb: 8, lineHeight: 1.8 }}
              >
                אנחנו מציעים מגוון רחב של שירותי צביעה מקצועיים, מותאמים לצרכים הספציפיים שלכם
              </Typography>
            </animated.div>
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
    </>
  );
};

export default Services; 