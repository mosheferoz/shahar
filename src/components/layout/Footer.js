import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Stack,
} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import logo from '../../assets/icons/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        py: 6,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 2 }}>
              <img 
                src={logo} 
                alt="Colors of Heaven - לוגו" 
                style={{ 
                  height: '60px',
                  width: '60px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }} 
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              אנחנו מתמחים בצביעת בתים ברמה הגבוהה ביותר, תוך שימוש בחומרים האיכותיים ביותר ומתן שירות מקצועי ואדיב.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              קישורים מהירים
            </Typography>
            <Stack spacing={1}>
              {[
                { text: 'דף הבית', path: '/' },
                { text: 'אודות', path: '/about' },
                { text: 'שירותים', path: '/services' },
                { text: 'פרויקטים', path: '/projects' },
                { text: 'צור קשר', path: '/contact' },
              ].map((item) => (
                <Link
                  key={item.text}
                  component={RouterLink}
                  to={item.path}
                  color="text.secondary"
                  sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  {item.text}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              משפטי
            </Typography>
            <Stack spacing={1}>
              {[
                { text: 'הצהרת נגישות', path: '/accessibility' },
                { text: 'מדיניות פרטיות', path: '/privacy' },
                { text: 'תנאי שימוש', path: '/terms' },
              ].map((item) => (
                <Link
                  key={item.text}
                  component={RouterLink}
                  to={item.path}
                  color="text.secondary"
                  sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                >
                  {item.text}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" color="text.primary" gutterBottom sx={{ textAlign: 'center' }}>
              צור קשר
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" alignItems="center">
              <Typography variant="body2" color="text.secondary">
                שחר ניסני
              </Typography>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="tel:0508334188" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                טלפון: 050-8334188
              </Typography>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="mailto:info@colorsofheaven.com" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                info@colorsofheaven.com
              </Typography>
            </Stack>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 1 }}>
              <IconButton color="primary" aria-label="פייסבוק - Colors of Heaven">
                <FacebookIcon />
              </IconButton>
              <IconButton color="primary" aria-label="אינסטגרם - Colors of Heaven">
                <InstagramIcon />
              </IconButton>
              <IconButton color="primary" aria-label="וואטסאפ - Colors of Heaven" component="a" href="https://wa.me/972508334188">
                <WhatsAppIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © {currentYear} Color of Heaven by Shahar Nissani. כל הזכויות שמורות.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer; 