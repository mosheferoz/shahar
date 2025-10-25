import React, { useRef, useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Tabs,
  Tab,
  IconButton,
  Dialog,
  DialogContent,
  Button,
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import gsap from 'gsap';
import { Helmet } from 'react-helmet-async';
import Masonry from 'react-masonry-css';
import { Gallery, Item } from 'react-photoswipe-gallery';
import 'photoswipe/dist/photoswipe.css';
import ReactCompareImage from 'react-compare-image';
import CloseIcon from '@mui/icons-material/Close';
import CompareIcon from '@mui/icons-material/Compare';
import PhoneIcon from '@mui/icons-material/Phone';
import { useNavigate } from 'react-router-dom';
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

const projects = [
  {
    id: 1,
    title: 'דירת יוקרה בתל אביב',
    category: 'interior',
    description: 'שיפוץ וצביעה מקיפים של דירת 5 חדרים',
    location: 'תל אביב',
    area: '120 מ"ר',
    duration: '5 ימים',
      imageBefore: interiorImg,
      imageAfter: interiorImg,
    details: 'פרויקט צביעה מקיף שכלל צביעת קירות, תקרות ומשקופים בדירת יוקרה חדשה.',
    highlights: [
      'שימוש בצבעים היפואלרגניים',
      'טכניקות צביעה מתקדמות',
      'גימור מושלם בכל פינה',
      'עמידה בלוח זמנים צפוף',
    ],
  },
  {
    id: 2,
    title: 'בניין מגורים ברמת גן',
    category: 'exterior',
    description: 'חידוש חזית בניין בן 4 קומות',
    location: 'רמת גן',
    area: '800 מ"ר',
    duration: '14 ימים',
    imageBefore: exteriorImg,
    imageAfter: exteriorImg,
    details: 'חידוש מלא של חזית הבניין כולל תיקוני טיח, איטום וצביעה בצבעים עמידים.',
    highlights: [
      'צבעים עמידים לתנאי חוץ',
      'טיפול מקיף בסדקים',
      'איטום מקצועי',
      'שימוש בציוד מתקדם',
    ],
  },
  {
    id: 3,
    title: 'קיר אומנותי',
    category: 'decorative',
    description: 'ציור קיר דקורטיבי בחדר ילדים',
    location: 'הרצליה',
    area: '15 מ"ר',
    duration: '3 ימים',
    imageBefore: decorativeImg,
    imageAfter: decorativeImg,
    details: 'יצירת קיר אומנותי בחדר ילדים עם אפקטים מיוחדים וצבעים ידידותיים לסביבה.',
    highlights: [
      'צבעים ידידותיים לסביבה',
      'עיצוב מותאם אישית',
      'טכניקות ציור מתקדמות',
      'תוצאה מרהיבה',
    ],
  },
  // Add more projects here...
];

const ProjectCard = ({ project, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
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
      <Box
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onClick(project)}
        sx={{
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
          borderRadius: 4,
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(212,175,55,0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-10px)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
          mb: 4,
        }}
      >
        <Box sx={{ position: 'relative', pt: '75%' }}>
          <motion.div
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${project.imageBefore})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${project.imageAfter})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              p: 3,
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
              color: 'white',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                textShadow: '0 2px 4px rgba(0,0,0,0.3)',
              }}
            >
              {project.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255,255,255,0.8)',
                mt: 1,
              }}
            >
              {project.description}
            </Typography>
          </Box>
          <motion.div
            animate={{
              scale: isHovered ? 1 : 0.8,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <IconButton
              sx={{
                backgroundColor: 'rgba(212,175,55,0.9)',
                '&:hover': {
                  backgroundColor: 'primary.main',
                },
              }}
            >
              <CompareIcon />
            </IconButton>
          </motion.div>
        </Box>
      </Box>
    </animated.div>
  );
};

const ProjectDialog = ({ project, open, onClose }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  if (!project) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          background: 'rgba(26, 26, 26, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(212,175,55,0.1)',
        },
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          color: 'white',
          zIndex: 1,
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h3"
            gutterBottom
            sx={{
              textAlign: 'center',
              mb: 4,
              background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(212,175,55,0.1)',
            }}
          >
            {project.title}
          </Typography>

          <Box sx={{ mb: 6 }}>
            <ReactCompareImage
              leftImage={project.imageBefore}
              rightImage={project.imageAfter}
              sliderPositionPercentage={0.5}
              sliderLineWidth={2}
              sliderLineColor="#D4AF37"
              handleSize={40}
              handle={
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    backgroundColor: 'primary.main',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 0 4px rgba(212,175,55,0.3)',
                  }}
                >
                  <CompareIcon sx={{ color: 'black' }} />
                </Box>
              }
            />
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Box
                sx={{
                  background: 'rgba(26,26,26,0.6)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 2,
                  p: 3,
                  border: '1px solid rgba(212,175,55,0.1)',
                }}
              >
                <Typography variant="h6" gutterBottom color="primary.main">
                  פרטי הפרויקט
                </Typography>
                <Typography variant="body1" paragraph color="white">
                  {project.details}
                </Typography>
                <Grid container spacing={2}>
                  {project.highlights.map((highlight, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          color: 'white',
                        }}
                      >
                        <CompareIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                        <Typography variant="body2">{highlight}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  background: 'rgba(26,26,26,0.6)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 2,
                  p: 3,
                  border: '1px solid rgba(212,175,55,0.1)',
                }}
              >
                <Typography variant="h6" gutterBottom color="primary.main">
                  מידע טכני
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" color="primary.main" gutterBottom>
                    מיקום
                  </Typography>
                  <Typography variant="body1" color="white" paragraph>
                    {project.location}
                  </Typography>

                  <Typography variant="body2" color="primary.main" gutterBottom>
                    שטח
                  </Typography>
                  <Typography variant="body1" color="white" paragraph>
                    {project.area}
                  </Typography>

                  <Typography variant="body2" color="primary.main" gutterBottom>
                    משך הפרויקט
                  </Typography>
                  <Typography variant="body1" color="white">
                    {project.duration}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};

const Projects = () => {
  const [category, setCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();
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

  const handleCategoryChange = (event, newValue) => {
    setCategory(newValue);
  };

  const filteredProjects = category === 'all'
    ? projects
    : projects.filter(project => project.category === category);

  const breakpointCols = {
    default: 3,
    1100: 2,
    700: 1
  };

  return (
    <>
      <Helmet>
        <title>פרויקטים - Color of Heaven | צביעה מקצועית</title>
        <meta
          name="description"
          content="גלריית פרויקטים נבחרים - צביעת פנים, חוץ ועבודות דקורטיביות"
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
                הפרויקטים שלנו
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: 'auto', mb: 8, lineHeight: 1.8 }}
              >
                גלריית עבודות נבחרות מהפרויקטים האחרונים שלנו
              </Typography>
            </animated.div>
          </Box>

          <Box sx={{ mb: 6 }}>
            <Tabs
              value={category}
              onChange={handleCategoryChange}
              centered
              sx={{
                '& .MuiTabs-indicator': {
                  backgroundColor: 'primary.main',
                },
                '& .MuiTab-root': {
                  color: 'text.secondary',
                  '&.Mui-selected': {
                    color: 'primary.main',
                  },
                },
              }}
            >
              <Tab label="הכל" value="all" />
              <Tab label="פנים" value="interior" />
              <Tab label="חוץ" value="exterior" />
              <Tab label="דקורטיבי" value="decorative" />
            </Tabs>
          </Box>

          <Masonry
            breakpointCols={breakpointCols}
            className="masonry-grid"
            columnClassName="masonry-grid_column"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={(project) => setSelectedProject(project)}
              />
            ))}
          </Masonry>

          <ProjectDialog
            project={selectedProject}
            open={!!selectedProject}
            onClose={() => setSelectedProject(null)}
          />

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

      <style jsx global>{`
        .masonry-grid {
          display: flex;
          width: auto;
          margin-left: -30px;
        }
        .masonry-grid_column {
          padding-left: 30px;
          background-clip: padding-box;
        }
      `}</style>
    </>
  );
};

export default Projects; 