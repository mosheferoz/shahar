import React from 'react';
import {
  Box,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [state, handleSubmit] = useForm("xkgpngzd");

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <Alert 
          severity="success"
          icon={<CheckCircleIcon sx={{ fontSize: 32 }} />}
          sx={{
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.15) 0%, rgba(46, 125, 50, 0.05) 100%)',
            borderRadius: 3,
            p: 3,
            border: '2px solid #4caf50',
            boxShadow: '0 8px 24px rgba(76, 175, 80, 0.2)',
            '& .MuiAlert-icon': {
              color: '#4caf50',
              fontSize: 32,
            }
          }}
        >
          <Typography variant="h6" sx={{ color: '#4caf50', fontWeight: 600, mb: 1 }}>
            הטופס נשלח בהצלחה! ✓
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.primary' }}>
            תודה רבה על פנייתך! אנו נחזור אליך בהקדם האפשרי.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
            נציג יצור איתך קשר בשעות הקרובות.
          </Typography>
        </Alert>
      </motion.div>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <TextField
        id="name"
        name="name"
        label="שם מלא"
        variant="outlined"
        required
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            '& fieldset': {
              borderColor: 'rgba(212,175,55,0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(212,175,55,0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          '& .MuiInputLabel-root': {
            color: 'text.secondary',
          },
          '& .MuiOutlinedInput-input': {
            color: 'white',
          },
        }}
      />
      <ValidationError prefix="Name" field="name" errors={state.errors} />

      <TextField
        id="phone"
        name="phone"
        label="טלפון"
        variant="outlined"
        required
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            '& fieldset': {
              borderColor: 'rgba(212,175,55,0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(212,175,55,0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          '& .MuiInputLabel-root': {
            color: 'text.secondary',
          },
          '& .MuiOutlinedInput-input': {
            color: 'white',
          },
        }}
      />
      <ValidationError prefix="Phone" field="phone" errors={state.errors} />

      <TextField
        id="email"
        name="email"
        label="אימייל"
        variant="outlined"
        type="email"
        required
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            '& fieldset': {
              borderColor: 'rgba(212,175,55,0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(212,175,55,0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          '& .MuiInputLabel-root': {
            color: 'text.secondary',
          },
          '& .MuiOutlinedInput-input': {
            color: 'white',
          },
        }}
      />
      <ValidationError prefix="Email" field="email" errors={state.errors} />

      <TextField
        id="message"
        name="message"
        label="הודעה"
        multiline
        rows={4}
        variant="outlined"
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            '& fieldset': {
              borderColor: 'rgba(212,175,55,0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(212,175,55,0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          '& .MuiInputLabel-root': {
            color: 'text.secondary',
          },
          '& .MuiOutlinedInput-input': {
            color: 'white',
          },
        }}
      />
      <ValidationError prefix="Message" field="message" errors={state.errors} />

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          type="submit"
          variant="contained"
          disabled={state.submitting}
          fullWidth
          sx={{
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 600,
            background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
            border: '1px solid rgba(212,175,55,0.5)',
            boxShadow: '0 4px 20px rgba(212,175,55,0.25)',
            color: '#000',
            '&:hover': {
              background: 'linear-gradient(45deg, #FFD700 30%, #D4AF37 90%)',
              boxShadow: '0 6px 25px rgba(212,175,55,0.35)',
            },
            '&:disabled': {
              background: 'rgba(212, 175, 55, 0.3)',
              color: 'rgba(0, 0, 0, 0.5)',
            },
          }}
        >
          {state.submitting ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CircularProgress size={24} sx={{ color: '#000' }} />
              <span>שולח...</span>
            </Box>
          ) : (
            'שלח פנייה'
          )}
        </Button>
      </motion.div>
    </Box>
  );
};

export default ContactForm; 