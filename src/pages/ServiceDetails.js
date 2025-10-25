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
  Stepper,
  Step,
  StepLabel,
  Divider,
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import { useParams, useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BrushIcon from '@mui/icons-material/Brush';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import PhoneIcon from '@mui/icons-material/Phone';
import ContactForm from '../components/forms/ContactForm';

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
    benefits: [
      'שיפור איכות האוויר בבית',
      'הגנה מפני עובש ורטיבות',
      'מראה מודרני ומרענן',
      'עמידות לאורך זמן',
      'קל לניקוי ותחזוקה',
      'ערך מוסף לנכס',
    ],
    image: '/images/services/interior.jpg',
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
    benefits: [
      'הגנה מפני פגעי מזג האוויר',
      'מניעת חדירת רטיבות',
      'שיפור המראה החיצוני',
      'הארכת חיי המבנה',
      'חיסכון בעלויות תחזוקה',
      'העלאת ערך הנכס',
    ],
    image: '/images/services/exterior.jpg',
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
    benefits: [
      'יצירת אווירה ייחודית',
      'התאמה מושלמת לעיצוב הבית',
      'הוספת ערך אומנותי',
      'שדרוג המראה הכללי',
      'יצירת נקודת מוקד מרשימה',
      'ביטוי אישי בעיצוב',
    ],
    image: '/images/services/decorative.jpg',
  },
];

const FeaturesList = ({ features, title }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    config: { tension: 300, friction: 20 },
  });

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
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" sx={{ color: 'primary.main', mb: 3, fontWeight: 600 }}>
            {title}
          </Typography>
          <List>
            {features.map((feature, index) => (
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
        </CardContent>
      </Card>
    </animated.div>
  );
};

const ProcessStepper = ({ process }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    config: { tension: 300, friction: 20 },
  });

  return (
    <animated.div style={springProps} ref={ref}>
      <Card
        sx={{
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(212,175,55,0.1)',
          p: 4,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
        }}
      >
        <Typography variant="h6" sx={{ color: 'primary.main', mb: 4, fontWeight: 600 }}>
          תהליך העבודה
        </Typography>
        <Stepper activeStep={-1} orientation="vertical">
          {process.map((step, index) => (
            <Step key={index} active={true}>
              <StepLabel
                StepIconProps={{
                  sx: {
                    color: 'primary.main',
                  },
                }}
              >
                <Typography color="text.secondary">{step}</Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Card>
    </animated.div>
  );
};

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id);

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

  if (!service) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>{`${service.title} - Color of Heaven | צביעה מקצועית`}</title>
        <meta name="description" content={service.longDescription} />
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
          <Box sx={{ mb: 4 }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/services')}
              sx={{
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'rgba(212,175,55,0.1)',
                },
              }}
            >
              חזרה לשירותים
            </Button>
          </Box>

          <Box ref={ref} sx={{ textAlign: 'center', mb: 10 }}>
            <animated.div style={titleSpring}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3,
                }}
              >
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
                    mr: 2,
                  }}
                >
                  <service.icon sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
              </Box>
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
                {service.title}
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: 'auto', mb: 8, lineHeight: 1.8 }}
              >
                {service.longDescription}
              </Typography>
            </animated.div>
          </Box>

          <Grid container spacing={4} sx={{ mb: 8 }}>
            <Grid item xs={12} md={6}>
              <FeaturesList features={service.features} title="מה אנחנו מציעים" />
            </Grid>
            <Grid item xs={12} md={6}>
              <FeaturesList features={service.benefits} title="היתרונות שלנו" />
            </Grid>
          </Grid>

          <ProcessStepper process={service.process} />

          <Box sx={{ mt: 8, textAlign: 'center' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<PhoneIcon />}
              onClick={() => navigate('/contact')}
              sx={{
                py: 2,
                px: 6,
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
              קבל הצעת מחיר
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default ServiceDetails; 