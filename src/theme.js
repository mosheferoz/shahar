import { createTheme } from '@mui/material/styles';

const goldColor = '#D4AF37';
const darkGold = '#B4943E';
const lightGold = '#FFD700';
const richBlack = '#0A0A0A';
const darkGrey = '#1A1A1A';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'dark',
    primary: {
      main: goldColor,
      light: lightGold,
      dark: darkGold,
      contrastText: richBlack,
    },
    secondary: {
      main: richBlack,
      light: darkGrey,
      dark: '#000000',
      contrastText: goldColor,
    },
    background: {
      default: richBlack,
      paper: darkGrey,
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
    },
  },
  typography: {
    fontFamily: '"Heebo", "Assistant", "Rubik", sans-serif',
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      color: '#ffffff',
      textShadow: `2px 2px 4px rgba(0,0,0,0.3)`,
      marginBottom: '1rem',
    },
    h2: {
      fontSize: '2.8rem',
      fontWeight: 600,
      color: goldColor,
    },
    h3: {
      fontSize: '2.2rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.8rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.4rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1.2rem',
      fontWeight: 500,
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '1rem',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: `0 4px 20px rgba(212, 175, 55, 0.25)`,
          },
        },
        contained: {
          background: `linear-gradient(45deg, ${darkGold} 0%, ${goldColor} 100%)`,
          '&:hover': {
            background: `linear-gradient(45deg, ${goldColor} 0%, ${lightGold} 100%)`,
          },
        },
        outlined: {
          borderColor: goldColor,
          color: goldColor,
          '&:hover': {
            borderColor: lightGold,
            color: lightGold,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: darkGrey,
          borderRadius: 16,
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
          border: `1px solid rgba(${goldColor}, 0.1)`,
          transition: 'transform 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(10, 10, 10, 0.9)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: 'rgba(212, 175, 55, 0.3)',
            },
            '&:hover fieldset': {
              borderColor: goldColor,
            },
            '&.Mui-focused fieldset': {
              borderColor: goldColor,
            },
          },
        },
      },
    },
  },
});

export default theme; 