import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import ContactForm from '../components/forms/ContactForm';

const contactInfo = {
  phone: '050-8334188',
  email: 'shaharnissani@gmail.com',
  address: 'באר יעקב ישראל',
  hours: 'א-ה: 08:00-18:00, ו: 08:00-13:00',
  whatsapp: '050-8334188',
  facebook: 'https://facebook.com/colorofheaven',
  instagram: 'https://instagram.com/colorofheaven',
};

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>צור קשר - Color of Heaven</title>
        <meta name="description" content="צרו איתנו קשר לקבלת הצעת מחיר או לכל שאלה. אנחנו כאן בשבילכם." />
      </Helmet>

      <Container maxWidth="lg">
        <Box sx={{ py: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              align="center"
              gutterBottom
              sx={{ mb: 2 }}
            >
              צרו איתנו קשר
            </Typography>
            <Typography
              variant="h5"
              align="center"
              color="text.secondary"
              sx={{ maxWidth: 800, mx: 'auto', mb: 6 }}
            >
              אנחנו כאן בשבילכם לכל שאלה, בקשה או הצעת מחיר
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Card>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" gutterBottom>
                      השאירו פרטים
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      paragraph
                    >
                      מלאו את הטופס ונחזור אליכם בהקדם
                    </Typography>
                    <ContactForm />
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* Contact Info */}
            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Card>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" gutterBottom>
                      פרטי התקשרות
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemIcon>
                          <PhoneIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary="טלפון"
                          secondary={contactInfo.phone}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <EmailIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary="אימייל"
                          secondary={contactInfo.email}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <LocationOnIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary="כתובת"
                          secondary={contactInfo.address}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <AccessTimeIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary="שעות פעילות"
                          secondary={contactInfo.hours}
                        />
                      </ListItem>
                    </List>

                    <Box sx={{ mt: 4 }}>
                      <Typography variant="h6" gutterBottom>
                        עקבו אחרינו
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          color="primary"
                          href={`https://wa.me/${contactInfo.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon />
                        </IconButton>
                        <IconButton
                          color="primary"
                          href={contactInfo.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FacebookIcon />
                        </IconButton>
                        <IconButton
                          color="primary"
                          href={contactInfo.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <InstagramIcon />
                        </IconButton>
                      </Box>
                    </Box>

                    {/* Google Maps Embed */}
                    <Box sx={{ mt: 4 }}>
                      <Typography variant="h6" gutterBottom>
                        מפה
                      </Typography>
                      <Box
                        component="iframe"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.126766806299!2d34.7818!3d32.0853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDA1JzA3LjEiTiAzNMKwNDYnNTQuNSJF!5e0!3m2!1sen!2sil!4v1625764428486!5m2!1sen!2sil"
                        sx={{
                          border: 0,
                          width: '100%',
                          height: 300,
                          borderRadius: 1,
                        }}
                        allowFullScreen=""
                        loading="lazy"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default Contact; 