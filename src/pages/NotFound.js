import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Stack,
  Paper,
} from '@mui/material';
import { motion } from 'framer-motion';
import HomeIcon from '@mui/icons-material/Home';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const NotFound = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const popularLinks = [
    { title: 'דף הבית', path: '/', description: 'חזרה לדף הראשי' },
    { title: 'שירותים', path: '/services', description: 'כל שירותי הצביעה שלנו' },
    { title: 'פרויקטים', path: '/projects', description: 'גלריית עבודות' },
    { title: 'צור קשר', path: '/contact', description: 'דבר איתנו' },
  ];

  return (
    <>
      <Helmet>
        <title>404 - העמוד לא נמצא | Colors of Heaven</title>
        <meta name="description" content="העמוד המבוקש לא נמצא באתר" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1a1a 100%)',
          display: 'flex',
          alignItems: 'center',
          py: 8,
        }}
      >
        <Container maxWidth="md">
          {/* Main 404 Content */}
          <motion.div {...fadeIn}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <SearchOffIcon
                sx={{ fontSize: 120, color: 'primary.main', mb: 3 }}
              />
              
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '6rem', md: '10rem' },
                  background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                  lineHeight: 1,
                }}
              >
                404
              </Typography>

              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{ color: 'white', mb: 2 }}
              >
                אופס! העמוד לא נמצא
              </Typography>

              <Typography variant="body1" color="text.secondary" paragraph>
                מצטערים, העמוד שחיפשת אינו קיים או הוסר.
              </Typography>
              <Typography variant="body1" color="text.secondary">
                ייתכן שהקישור שגוי או שהעמוד הועבר למיקום אחר.
              </Typography>
            </Box>
          </motion.div>

          {/* Quick Links */}
          <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                mb: 4,
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
                color="primary.main"
                sx={{ mb: 3, textAlign: 'center' }}
              >
                איפה תרצה להמשיך?
              </Typography>

              <Stack spacing={2}>
                {popularLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Button
                      component={RouterLink}
                      to={link.path}
                      fullWidth
                      variant="outlined"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        py: 2,
                        justifyContent: 'space-between',
                        borderColor: 'primary.main',
                        color: 'white',
                        '&:hover': {
                          borderColor: 'primary.light',
                          bgcolor: 'rgba(212, 175, 55, 0.1)',
                        },
                      }}
                    >
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="h6">{link.title}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {link.description}
                        </Typography>
                      </Box>
                    </Button>
                  </motion.div>
                ))}
              </Stack>
            </Paper>
          </motion.div>

          {/* Main Action Button */}
          <motion.div {...fadeIn} transition={{ delay: 0.7 }}>
            <Box sx={{ textAlign: 'center' }}>
              <Button
                component={RouterLink}
                to="/"
                variant="contained"
                size="large"
                startIcon={<HomeIcon />}
                sx={{
                  bgcolor: 'primary.main',
                  color: '#000',
                  fontWeight: 700,
                  px: 6,
                  py: 2,
                  fontSize: '1.1rem',
                  '&:hover': {
                    bgcolor: 'primary.dark',
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                חזרה לדף הבית
              </Button>
            </Box>
          </motion.div>

          {/* Help Section */}
          <motion.div {...fadeIn} transition={{ delay: 0.9 }}>
            <Paper
              sx={{
                mt: 4,
                p: 3,
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
                border: '1px solid',
                borderColor: 'primary.main',
              }}
            >
              <Typography variant="body2" color="text.secondary" paragraph>
                צריך עזרה? אנחנו כאן בשבילך!
              </Typography>
              <Stack direction="row" spacing={2} justifyContent="center">
                <Button
                  variant="text"
                  color="primary"
                  href="tel:0508334188"
                  sx={{ fontWeight: 600 }}
                >
                  התקשר: 050-8334188
                </Button>
                <Button
                  component={RouterLink}
                  to="/contact"
                  variant="text"
                  color="primary"
                  sx={{ fontWeight: 600 }}
                >
                  שלח הודעה
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default NotFound;

