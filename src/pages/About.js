import React, { useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import BrushIcon from '@mui/icons-material/Brush';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarIcon from '@mui/icons-material/Star';
import BuildIcon from '@mui/icons-material/Build';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const AnimatedBackground = () => (
  <Canvas style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
    <Stars count={1000} depth={50} fade speed={1.5} />
    <ambientLight intensity={0.5} />
    <pointLight position={[10, 10, 10]} />
  </Canvas>
);

const values = [
  {
    icon: BrushIcon,
    title: 'מקצועיות',
    description: 'צוות מיומן עם ניסיון רב בתחום הצביעה המקצועית',
  },
  {
    icon: StarIcon,
    title: 'איכות',
    description: 'שימוש בחומרים האיכותיים ביותר ובטכניקות המתקדמות ביותר',
  },
  {
    icon: AccessTimeIcon,
    title: 'אמינות',
    description: 'עמידה בלוחות זמנים ומחויבות מלאה לשביעות רצון הלקוח',
  },
  {
    icon: SupportAgentIcon,
    title: 'שירות אישי',
    description: 'ליווי צמוד לאורך כל הפרויקט ומענה מהיר לכל שאלה',
  },
];

const teamMembers = [
  {
    name: 'שחר ניסני',
    role: 'מנהל ומייסד',
    avatar: '/images/team/shahar.jpg',
    description: 'מומחה בתחום הצביעה המקצועית עם ניסיון עשיר בפרויקטים מורכבים ומאתגרים. מוביל את החברה בחזון של מצוינות, חדשנות ושירות ללא פשרות.',
  },
  {
    name: 'אלירן כהן',
    role: 'ראש צוות',
    avatar: '/images/team/moshe.jpg',
    description: 'מומחה בצביעת פנים וחוץ עם התמחות מיוחדת בטכניקות צביעה מתקדמות. אחראי על הדרכת צוותי העבודה והבטחת איכות הביצוע.',
  },
  {
    name: 'גיא הלר',
    role: 'ראש צוות',
    avatar: '/images/team/guy.jpg',
    description: 'בעל ניסיון רב בניהול פרויקטים מורכבים וצביעה דקורטיבית. מתמחה בפתרונות יצירתיים ובהתאמת טכניקות הצביעה לצרכי הלקוח.',
  },
];

const ValueCard = ({ value, index }) => {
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
              <value.icon sx={{ fontSize: 30, color: 'primary.main' }} />
            </Box>
            <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 600 }}>
              {value.title}
            </Typography>
          </Box>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            {value.description}
          </Typography>
        </CardContent>
      </Card>
    </animated.div>
  );
};

const TeamMemberCard = ({ member, index }) => {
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
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <Avatar
            src={member.avatar}
            alt={member.name}
            sx={{
              width: 120,
              height: 120,
              mx: 'auto',
              mb: 3,
              border: '3px solid',
              borderColor: 'primary.main',
            }}
          />
          <Typography variant="h5" sx={{ color: 'primary.main', fontWeight: 600, mb: 1 }}>
            {member.name}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
            {member.role}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            {member.description}
          </Typography>
        </CardContent>
      </Card>
    </animated.div>
  );
};

const About = () => {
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
        <title>אודות - Color of Heaven | צביעה מקצועית</title>
        <meta
          name="description"
          content="הכירו את הצוות המקצועי שלנו והערכים המובילים אותנו בדרך להפוך את הבית שלכם למושלם"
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
                מי אנחנו
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: 'auto', mb: 8, lineHeight: 1.8 }}
              >
                אנחנו מאמינים שצביעה מקצועית היא אומנות. כבר למעלה מעשור אנחנו מביאים את הצבע והחיים לבתים ועסקים ברחבי הארץ
              </Typography>
            </animated.div>
          </Box>

          <Box sx={{ mb: 15 }}>
            <Typography
              variant="h2"
              align="center"
              gutterBottom
              sx={{
                mb: 6,
                background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 20px rgba(212,175,55,0.1)',
              }}
            >
              הערכים שלנו
            </Typography>
            <Grid container spacing={4}>
              {values.map((value, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <ValueCard value={value} index={index} />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box>
            <Typography
              variant="h2"
              align="center"
              gutterBottom
              sx={{
                mb: 6,
                background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 20px rgba(212,175,55,0.1)',
              }}
            >
              הצוות שלנו
            </Typography>
            <Grid container spacing={4}>
              {teamMembers.map((member, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <TeamMemberCard member={member} index={index} />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default About; 