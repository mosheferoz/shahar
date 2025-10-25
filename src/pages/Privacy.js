import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Container,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';

const Privacy = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const sections = [
    {
      title: 'איסוף מידע',
      content: [
        'אנו אוספים מידע אישי שאתה מספק לנו במפורש, כגון: שם, טלפון, כתובת דוא"ל וכתובת.',
        'המידע נאסף כאשר אתה ממלא טופס יצירת קשר, מבקש הצעת מחיר או יוצר קשר איתנו.',
        'אנו לא אוספים מידע אישי באופן אוטומטי ללא ידיעתך.',
      ],
    },
    {
      title: 'שימוש במידע',
      content: [
        'המידע משמש אותנו אך ורק למטרות הבאות:',
        '• ליצירת קשר איתך בנוגע לבקשתך לשירותי צביעה',
        '• למתן הצעות מחיר מדויקות',
        '• לתיאום פגישות וביצוע עבודות צביעה',
        '• לשיפור השירות שלנו',
        'אנו לא נמכור, נשכיר או נשתף את המידע האישי שלך עם צדדים שלישיים ללא הסכמתך.',
      ],
    },
    {
      title: 'אבטחת מידע',
      content: [
        'אנו נוקטים באמצעי אבטחה סבירים כדי להגן על המידע האישי שלך.',
        'המידע מאוחסן באופן מאובטח ונגיש רק לעובדי החברה המורשים.',
        'אנו משתמשים בטכנולוגיות הצפנה מתקדמות להגנה על נתוניך.',
      ],
    },
    {
      title: 'Cookies (עוגיות)',
      content: [
        'האתר שלנו משתמש ב-cookies בסיסיים לשיפור חווית המשתמש.',
        'Cookies אלה עוזרים לזכור את העדפות הנגישות שלך.',
        'אתה יכול לבחור לדחות cookies דרך הגדרות הדפדפן שלך, אך זה עשוי להשפיע על פונקציונליות מסוימת של האתר.',
      ],
    },
    {
      title: 'זכויות המשתמש',
      content: [
        'יש לך זכות לבקש לצפות במידע האישי ששמור עליך במערכות שלנו.',
        'יש לך זכות לבקש לתקן או למחוק את המידע האישי שלך.',
        'יש לך זכות להתנגד לשימוש במידע האישי שלך למטרות שיווקיות.',
        'לביצוע זכויות אלה, צור קשר איתנו בטלפון 050-8334188.',
      ],
    },
    {
      title: 'שינויים במדיניות',
      content: [
        'אנו שומרים לעצמנו את הזכות לעדכן מדיניות פרטיות זו מעת לעת.',
        'שינויים מהותיים יפורסמו באתר ויכללו תאריך עדכון.',
        'המשך השימוש באתר לאחר שינויים מהווה הסכמה למדיניות המעודכנת.',
      ],
    },
    {
      title: 'תאימות ל-GDPR',
      content: [
        'מדיניות הפרטיות שלנו תואמת לתקנות ההגנה על מידע האירופיות (GDPR).',
        'אנו מכבדים את זכויות הפרטיות של כל המשתמשים באתר.',
      ],
    },
    {
      title: 'יצירת קשר',
      content: [
        'לכל שאלה בנוגע למדיניות הפרטיות או לנושאי פרטיות, ניתן ליצור קשר:',
        '• שחר ניסני',
        '• טלפון: 050-8334188',
        '• דוא"ל: info@colorsofheaven.com',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>מדיניות פרטיות | Colors of Heaven - שחר ניסני</title>
        <meta
          name="description"
          content="מדיניות הפרטיות של Colors of Heaven - הגנה על המידע האישי שלך"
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
              <PrivacyTipIcon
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
                מדיניות פרטיות
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Colors of Heaven - צביעת בתים מקצועית
              </Typography>
              <Box
                sx={{
                  mt: 3,
                  p: 2,
                  bgcolor: 'rgba(212, 175, 55, 0.1)',
                  borderRadius: 2,
                  display: 'inline-block',
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  <strong>תאריך עדכון אחרון:</strong> אוקטובר 2025
                </Typography>
              </Box>
            </Box>
          </motion.div>

          {/* Introduction */}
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
              <Typography variant="body1" paragraph>
                ב-Colors of Heaven, בניהולו של <strong>שחר ניסני</strong>, אנו
                מכבדים את פרטיותך ומחויבים להגן על המידע האישי שלך. מדיניות פרטיות
                זו מסבירה כיצד אנו אוספים, משתמשים ומגנים על המידע שלך.
              </Typography>
              <Typography variant="body1">
                השימוש באתר שלנו מהווה הסכמה למדיניות פרטיות זו. אם אינך מסכים
                למדיניות זו, אנא הימנע משימוש באתר.
              </Typography>
            </Paper>
          </motion.div>

          {/* Sections */}
          {sections.map((section, index) => (
            <motion.div
              key={index}
              {...fadeIn}
              transition={{ delay: 0.1 * (index + 3) }}
            >
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  mb: 3,
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography
                  variant="h5"
                  gutterBottom
                  color="primary.main"
                  sx={{ mb: 3 }}
                >
                  {section.title}
                </Typography>
                <List>
                  {section.content.map((item, idx) => (
                    <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                      <ListItemText
                        primary={item}
                        primaryTypographyProps={{
                          variant: 'body1',
                          color: 'text.secondary',
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </motion.div>
          ))}

          {/* Footer Note */}
          <motion.div {...fadeIn} transition={{ delay: 1 }}>
            <Paper
              sx={{
                p: 3,
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(255, 215, 0, 0.05) 100%)',
                border: '1px solid',
                borderColor: 'primary.main',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                הגנה על פרטיותך חשובה לנו. אנו מתחייבים לטפל במידע שלך באחריות
                ובהתאם לכל החוקים הרלוונטיים.
              </Typography>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default Privacy;

