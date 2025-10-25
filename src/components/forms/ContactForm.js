import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  TextField,
  Button,
  Box,
  Alert,
  CircularProgress,
  Collapse,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { motion, AnimatePresence } from 'framer-motion';

const schema = yup.object().shape({
  name: yup.string().required('נא להזין שם מלא'),
  phone: yup
    .string()
    .required('נא להזין מספר טלפון')
    .matches(/^[0-9]{9,10}$/, 'מספר טלפון לא תקין'),
  email: yup
    .string()
    .email('כתובת אימייל לא תקינה')
    .required('נא להזין כתובת אימייל'),
  message: yup.string(),
});

const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setSubmitStatus({ type: '', message: '' });
    
    try {
      const response = await fetch('https://formspree.io/f/xkgpngzd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        reset();
        setSubmitStatus({
          type: 'success',
          message: 'תודה רבה! קיבלנו את פנייתך ונחזור אליך בהקדם האפשרי.'
        });
        
        // הסתרת ההודעה אחרי 8 שניות
        setTimeout(() => {
          setSubmitStatus({ type: '', message: '' });
        }, 8000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({
        type: 'error',
        message: 'אירעה שגיאה בשליחת הטופס. אנא נסה שנית או צור קשר טלפונית: 050-8334188'
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      {/* הודעות הצלחה/שגיאה */}
      <AnimatePresence>
        {submitStatus.message && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <Alert
              severity={submitStatus.type}
              icon={submitStatus.type === 'success' ? <CheckCircleIcon /> : <ErrorIcon />}
              sx={{
                mb: 2,
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                '& .MuiAlert-icon': {
                  fontSize: 28,
                },
                background: submitStatus.type === 'success' 
                  ? 'linear-gradient(135deg, rgba(46, 125, 50, 0.15) 0%, rgba(46, 125, 50, 0.05) 100%)'
                  : 'linear-gradient(135deg, rgba(211, 47, 47, 0.15) 0%, rgba(211, 47, 47, 0.05) 100%)',
                border: `1px solid ${submitStatus.type === 'success' ? '#4caf50' : '#f44336'}`,
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {submitStatus.message}
              </Typography>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <TextField
        {...register('name')}
        label="שם מלא"
        variant="outlined"
        fullWidth
        error={!!errors.name}
        helperText={errors.name?.message}
        disabled={isSubmitting}
      />

      <TextField
        {...register('phone')}
        label="טלפון"
        variant="outlined"
        fullWidth
        error={!!errors.phone}
        helperText={errors.phone?.message}
        disabled={isSubmitting}
      />

      <TextField
        {...register('email')}
        label="אימייל"
        variant="outlined"
        fullWidth
        error={!!errors.email}
        helperText={errors.email?.message}
        disabled={isSubmitting}
      />

      <TextField
        {...register('message')}
        label="הודעה (לא חובה)"
        variant="outlined"
        fullWidth
        multiline
        rows={3}
        error={!!errors.message}
        helperText={errors.message?.message}
        disabled={isSubmitting}
      />

      <motion.div
        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
      >
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          disabled={isSubmitting}
          sx={{ 
            mt: 1,
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 600,
            background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
            boxShadow: '0 3px 15px rgba(212, 175, 55, 0.3)',
            '&:hover': {
              background: 'linear-gradient(45deg, #FFD700 30%, #D4AF37 90%)',
              boxShadow: '0 5px 20px rgba(212, 175, 55, 0.4)',
            },
            '&:disabled': {
              background: 'rgba(212, 175, 55, 0.3)',
            },
          }}
        >
          {isSubmitting ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CircularProgress size={24} sx={{ color: '#000' }} />
              <span>שולח...</span>
            </Box>
          ) : (
            'שליחה'
          )}
        </Button>
      </motion.div>
    </Box>
  );
};

export default ContactForm; 