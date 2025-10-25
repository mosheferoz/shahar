import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Button,
  useScrollTrigger,
  Slide,
  useTheme,
  useMediaQuery,
  Typography,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/icons/logo.png';

const navItems = [
  { title: 'בית', path: '/' },
  { title: 'אודות', path: '/about' },
  { title: 'שירותים', path: '/services' },
  { title: 'פרויקטים', path: '/projects' },
  { title: 'צור קשר', path: '/contact' },
];

function HideOnScroll({ children }) {
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsScrolled(offset > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle keyboard navigation for mobile menu
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const NavLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <Button
        component={Link}
        to={to}
        aria-current={isActive ? 'page' : undefined}
        sx={{
          color: isActive ? 'primary.main' : 'white',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            width: isActive ? '100%' : '0%',
            height: '2px',
            bottom: 0,
            left: 0,
            backgroundColor: theme.palette.primary.main,
            transition: 'width 0.3s ease-in-out',
          },
          '&:hover::after': {
            width: '100%',
          },
          '&:focus-visible': {
            outline: `3px solid ${theme.palette.primary.main}`,
            outlineOffset: '4px',
            borderRadius: '4px',
          },
        }}
      >
        {children}
      </Button>
    );
  };

  const drawer = (
    <Box
      role="navigation"
      aria-label="תפריט ניווט ראשי"
      sx={{
        height: '100%',
        background: `linear-gradient(to bottom, ${theme.palette.background.default}, ${theme.palette.background.paper})`,
        padding: '2rem',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box
          component={motion.div}
          whileHover={{ scale: 1.03 }}
        >
          <img 
            src={logo} 
            alt="לוגו Colors of Heaven - צביעת בתים מקצועית" 
            style={{ 
              height: '60px',
              width: '60px',
              borderRadius: '50%',
              objectFit: 'cover',
            }} 
          />
        </Box>
        <IconButton 
          onClick={handleDrawerToggle} 
          aria-label="סגור תפריט ניווט"
          sx={{ 
            color: 'primary.main',
            '&:focus-visible': {
              outline: `3px solid ${theme.palette.primary.main}`,
              outlineOffset: '2px',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <List component="nav" aria-label="קישורי ניווט">
        {navItems.map((item) => (
          <ListItem
            key={item.title}
            component={Link}
            to={item.path}
            onClick={handleDrawerToggle}
            aria-current={location.pathname === item.path ? 'page' : undefined}
            sx={{
              borderBottom: `1px solid ${theme.palette.primary.main}20`,
              '&:last-child': { borderBottom: 'none' },
              '&:focus-visible': {
                outline: `3px solid ${theme.palette.primary.main}`,
                outlineOffset: '-2px',
                backgroundColor: `${theme.palette.primary.main}20`,
              },
            }}
          >
            <ListItemText
              primary={item.title}
              sx={{
                color: location.pathname === item.path ? 'primary.main' : 'white',
                transition: 'color 0.3s ease-in-out',
                '&:hover': { color: 'primary.main' },
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <AppBar
          component={motion.nav}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          role="banner"
          aria-label="כותרת עליונה ותפריט ניווט"
          sx={{
            background: isScrolled
              ? 'rgba(10, 10, 10, 0.95)'
              : 'transparent',
            boxShadow: isScrolled
              ? '0 4px 30px rgba(0, 0, 0, 0.1)'
              : 'none',
            backdropFilter: isScrolled ? 'blur(10px)' : 'none',
            transition: 'all 0.3s ease-in-out',
          }}
        >
          <Container maxWidth="lg">
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                py: 2,
              }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Link 
                  to="/" 
                  style={{ textDecoration: 'none' }}
                  aria-label="חזרה לדף הבית - Colors of Heaven"
                >
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.03 }}
                  >
                    <img 
                      src={logo} 
                      alt="לוגו Colors of Heaven - צביעת בתים מקצועית על ידי שחר ניסני" 
                      style={{ 
                        height: '70px',
                        width: '70px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                      }} 
                    />
                  </Box>
                </Link>
              </motion.div>

              {isMobile ? (
                <IconButton
                  color="primary"
                  aria-label={mobileOpen ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט'}
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-navigation-drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{
                    '&:focus-visible': {
                      outline: `3px solid ${theme.palette.primary.main}`,
                      outlineOffset: '2px',
                    },
                  }}
                >
                  <MenuIcon />
                </IconButton>
              ) : (
                <Box
                  component="nav"
                  aria-label="תפריט ניווט ראשי"
                  sx={{
                    display: 'flex',
                    gap: 4,
                    alignItems: 'center',
                  }}
                >
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <NavLink to={item.path}>{item.title}</NavLink>
                    </motion.div>
                  ))}
                </Box>
              )}
            </Box>
          </Container>
        </AppBar>
      </HideOnScroll>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        id="mobile-navigation-drawer"
        aria-labelledby="mobile-menu-button"
        ModalProps={{ 
          keepMounted: true,
          'aria-modal': true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
          },
        }}
      >
        {drawer}
      </Drawer>
      
      {/* Toolbar placeholder to prevent content from hiding under AppBar */}
      <Box 
        sx={{ height: { xs: 70, md: 90 } }} 
        aria-hidden="true" 
      />
    </>
  );
};

export default Navbar; 