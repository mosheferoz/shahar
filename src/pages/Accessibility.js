import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Container,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { motion } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';

const Accessibility = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const accessibilityFeatures = [
    'התאמת גודל טקסט (80% עד 200%)',
    'ניגודיות גבוהה',
    'הדגשת קישורים וכותרות',
    'גופן קריא (Arial)',
    'מרווח טקסט מוגדל',
    'ניווט מלא במקלדת',
    'תמיכה בקוראי מסך (NVDA, JAWS, VoiceOver)',
    'קישור דילוג לתוכן ראשי',
    'ARIA labels מלאים',
    'Focus indicators ברורים',
  ];

  const keyboardShortcuts = [
    { key: 'Tab', description: 'מעבר לאלמנט הבא' },
    { key: 'Shift + Tab', description: 'מעבר לאלמנט הקודם' },
    { key: 'Enter / Space', description: 'הפעלת כפתור/קישור' },
    { key: 'Escape', description: 'סגירת תפריט/חלון' },
  ];

  return (
    <>
      <Helmet>
        <title>הצהרת נגישות | Colors of Heaven - שחר ניסני</title>
        <meta
          name="description"
          content="הצהרת נגישות של Colors of Heaven - האתר תואם לתקן הישראלי 5568 ברמת AA"
        />
      </Helmet>

      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1a1a 100%)',
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          {/* Header */}
          <motion.div {...fadeIn}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <AccessibilityNewIcon
                sx={{ fontSize: 80, color: 'primary.main', mb: 2 }}
              />
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #D4AF37 30%, #FFD700 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 2,
                }}
              >
                הצהרת נגישות
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Colors of Heaven - צביעת בתים מקצועית
              </Typography>
            </Box>
          </motion.div>

          {/* Main Content */}
          <Grid container spacing={4}>
            {/* תקן נגישות */}
            <Grid item xs={12}>
              <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography variant="h4" gutterBottom color="primary.main">
                    תקן נגישות
                  </Typography>
                  <Typography variant="body1" paragraph>
                    האתר של Colors of Heaven תואם לתקן הישראלי{' '}
                    <strong>ת"י 5568</strong> ברמת <strong>AA</strong>, המבוסס על
                    הנחיות <strong>WCAG 2.1</strong> (Web Content Accessibility
                    Guidelines).
                  </Typography>
                  <Typography variant="body1" paragraph>
                    אנו ב-Colors of Heaven מחויבים להנגשת האתר לכלל האוכלוסייה, כולל
                    אנשים עם מוגבלויות, ופועלים באופן שוטף לשיפור נגישות האתר.
                  </Typography>
                  <Box
                    sx={{
                      mt: 3,
                      p: 2,
                      bgcolor: 'rgba(212, 175, 55, 0.1)',
                      borderRight: '4px solid',
                      borderColor: 'primary.main',
                    }}
                  >
                    <Typography variant="body2">
                      <strong>תאריך עדכון אחרון:</strong> אוקטובר 2025
                    </Typography>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>

            {/* תכונות נגישות */}
            <Grid item xs={12} md={6}>
              <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography variant="h5" gutterBottom color="primary.main">
                    תכונות נגישות באתר
                  </Typography>
                  <List>
                    {accessibilityFeatures.map((feature, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon>
                          <CheckCircleIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              </motion.div>
            </Grid>

            {/* קיצורי מקלדת */}
            <Grid item xs={12} md={6}>
              <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography variant="h5" gutterBottom color="primary.main">
                    קיצורי מקלדת
                  </Typography>
                  <List>
                    {keyboardShortcuts.map((shortcut, index) => (
                      <React.Fragment key={index}>
                        <ListItem>
                          <Box sx={{ width: '100%' }}>
                            <Box
                              sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <Typography
                                variant="body2"
                                sx={{
                                  bgcolor: 'primary.main',
                                  color: '#000',
                                  px: 2,
                                  py: 0.5,
                                  borderRadius: 1,
                                  fontWeight: 600,
                                }}
                              >
                                {shortcut.key}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {shortcut.description}
                              </Typography>
                            </Box>
                          </Box>
                        </ListItem>
                        {index < keyboardShortcuts.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                </Paper>
              </motion.div>
            </Grid>

            {/* נציג נגישות */}
            <Grid item xs={12}>
              <motion.div {...fadeIn} transition={{ delay: 0.5 }}>
                <Card
                  sx={{
                    background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
                    border: '2px solid',
                    borderColor: 'primary.main',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="h4"
                      gutterBottom
                      color="primary.main"
                      sx={{ textAlign: 'center', mb: 4 }}
                    >
                      נציג נגישות ויצירת קשר
                    </Typography>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={4}>
                        <Box sx={{ textAlign: 'center' }}>
                          <PersonIcon
                            sx={{ fontSize: 48, color: 'primary.main', mb: 2 }}
                          />
                          <Typography variant="h6" gutterBottom>
                            שם הנציג
                          </Typography>
                          <Typography variant="body1" color="text.secondary">
                            שחר ניסני
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box sx={{ textAlign: 'center' }}>
                          <PhoneIcon
                            sx={{ fontSize: 48, color: 'primary.main', mb: 2 }}
                          />
                          <Typography variant="h6" gutterBottom>
                            טלפון
                          </Typography>
                          <Typography
                            variant="body1"
                            color="text.secondary"
                            component="a"
                            href="tel:0508334188"
                            sx={{
                              textDecoration: 'none',
                              '&:hover': { color: 'primary.main' },
                            }}
                          >
                            050-8334188
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box sx={{ textAlign: 'center' }}>
                          <EmailIcon
                            sx={{ fontSize: 48, color: 'primary.main', mb: 2 }}
                          />
                          <Typography variant="h6" gutterBottom>
                            דוא"ל
                          </Typography>
                          <Typography
                            variant="body1"
                            color="text.secondary"
                            component="a"
                            href="mailto:info@colorsofheaven.com"
                            sx={{
                              textDecoration: 'none',
                              '&:hover': { color: 'primary.main' },
                            }}
                          >
                            info@colorsofheaven.com
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                    <Box sx={{ textAlign: 'center', mt: 4 }}>
                      <Typography variant="body1" paragraph>
                        אם נתקלת בבעיית נגישות באתר או שיש לך הצעה לשיפור, אנא פנה
                        אלינו:
                      </Typography>
                      <Button
                        variant="contained"
                        size="large"
                        href="tel:0508334188"
                        startIcon={<PhoneIcon />}
                        sx={{
                          bgcolor: 'primary.main',
                          color: '#000',
                          fontWeight: 700,
                          px: 4,
                          '&:hover': {
                            bgcolor: 'primary.dark',
                          },
                        }}
                      >
                        התקשר עכשיו
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* מידע נוסף */}
            <Grid item xs={12}>
              <motion.div {...fadeIn} transition={{ delay: 0.6 }}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 4,
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography variant="h5" gutterBottom color="primary.main">
                    מידע נוסף
                  </Typography>
                  <Typography variant="body1" paragraph>
                    <strong>דפדפנים נתמכים:</strong> Chrome 90+, Firefox 88+,
                    Safari 14+, Edge 90+
                  </Typography>
                  <Typography variant="body1" paragraph>
                    <strong>טכנולוגיות מסייעות:</strong> NVDA, JAWS, VoiceOver,
                    TalkBack, ChromeVox
                  </Typography>
                  <Typography variant="body1" paragraph>
                    <strong>התאמה למכשירים:</strong> האתר מותאם לצפייה בכל
                    הרזולוציות - מחשב, טאבלט ומובייל
                  </Typography>
                  <Divider sx={{ my: 3 }} />
                  <Typography variant="body2" color="text.secondary">
                    אנו מחויבים לפתור בעיות נגישות בהקדם האפשרי. במידה ונתקלת בבעיה,
                    אנא דווח לנו ונטפל בכך בהקדם.
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default Accessibility;

