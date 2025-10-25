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
} from '@mui/material';
import { motion } from 'framer-motion';
import GavelIcon from '@mui/icons-material/Gavel';

const Terms = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const sections = [
    {
      title: 'הסכמה לתנאי השימוש',
      content: [
        'השימוש באתר Colors of Heaven מהווה הסכמה מלאה ובלתי מסויגת לתנאי שימוש אלה.',
        'אם אינך מסכים לתנאים אלה, אנא הימנע משימוש באתר.',
        'אנו שומרים לעצמנו את הזכות לשנות תנאים אלה בכל עת ללא הודעה מוקדמת.',
      ],
    },
    {
      title: 'שירותי החברה',
      content: [
        'Colors of Heaven, בניהולו של שחר ניסני, מספקת שירותי צביעה מקצועיים.',
        'השירותים כוללים: צביעה פנים, צביעה חוץ, צביעה דקורטיבית ועוד.',
        'כל השירותים ניתנים בכפוף להסכמה מראש ולהזמנה רשמית.',
        'המחירים והתנאים המופיעים באתר הם להמחשה בלבד ועשויים להשתנות.',
      ],
    },
    {
      title: 'הזמנת שירותים',
      content: [
        'הצעות מחיר ניתנות לאחר בדיקה מקצועית במקום.',
        'הזמנה תיחשב כסופית רק לאחר קבלת אישור בכתב מהחברה.',
        'ביטול הזמנה לאחר תחילת העבודה עשוי לגרור תשלום על עבודה שבוצעה.',
        'זמני ביצוע הינם משוערים ועשויים להשתנות בהתאם לנסיבות.',
      ],
    },
    {
      title: 'תשלום',
      content: [
        'התשלום יבוצע בהתאם להסכם שנחתם בין הצדדים.',
        'בדרך כלל נדרש מקדמה לפני תחילת העבודה ויתרה בסיום.',
        'אי תשלום במועד עלול לגרום להפסקת העבודה ולנקיטת הליכים משפטיים.',
        'כל התשלומים כוללים מע"מ כחוק.',
      ],
    },
    {
      title: 'אחריות',
      content: [
        'אנו מספקים אחריות על העבודה שבוצעה בהתאם לתקן המקצועי.',
        'האחריות אינה מכסה נזקים שנגרמו כתוצאה משימוש לא נכון או טיפול לקוי.',
        'תקופת האחריות תוגדר בהסכם ספציפי לכל פרויקט.',
        'כל תביעת אחריות תיבדק על ידינו באופן מקצועי.',
      ],
    },
    {
      title: 'אחריות משפטית',
      content: [
        'החברה לא תישא באחריות לנזקים עקיפים, תוצאתיים או מיוחדים.',
        'האחריות מוגבלת לסכום ששולם בפועל עבור השירות.',
        'החברה אינה אחראית לעיכובים שנגרמו כתוצאה מכוח עליון או נסיבות שאינן בשליטתה.',
      ],
    },
    {
      title: 'קניין רוחני',
      content: [
        'כל התוכן באתר, לרבות טקסטים, תמונות, לוגו ועיצוב, הוא רכושה של החברה.',
        'אין לעשות שימוש בתכנים ללא אישור מפורש בכתב.',
        'הפרת זכויות יוצרים תגרור הליכים משפטיים.',
      ],
    },
    {
      title: 'פרטיות',
      content: [
        'השימוש באתר כפוף למדיניות הפרטיות שלנו.',
        'אנו מתחייבים לשמור על סודיות המידע שלך.',
        'למידע מפורט, ראה את מדיניות הפרטיות שלנו.',
      ],
    },
    {
      title: 'שיפוט וסמכות',
      content: [
        'תנאים אלה כפופים לדיני מדינת ישראל.',
        'כל מחלוקת תתברר אך ורק בבתי המשפט המוסמכים בישראל.',
        'השפה המחייבת של תנאים אלה היא עברית.',
      ],
    },
    {
      title: 'יצירת קשר',
      content: [
        'לכל שאלה או בירור בנוגע לתנאי השימוש:',
        '• שם: שחר ניסני',
        '• טלפון: 050-8334188',
        '• דוא"ל: info@colorsofheaven.com',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>תנאי שימוש | Colors of Heaven - שחר ניסני</title>
        <meta
          name="description"
          content="תנאי השימוש של Colors of Heaven - קרא את התנאים לפני השימוש באתר"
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
              <GavelIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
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
                תנאי שימוש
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
                ברוכים הבאים ל-Colors of Heaven! תנאי שימוש אלה מגדירים את הכללים
                וההנחיות לשימוש באתר ובשירותי החברה.
              </Typography>
              <Typography variant="body1">
                אנא קרא תנאים אלה בעיון לפני השימוש באתר או הזמנת שירותים. המשך
                השימוש באתר מהווה הסכמה לתנאים אלה.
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
                  {index + 1}. {section.title}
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
          <motion.div {...fadeIn} transition={{ delay: 1.5 }}>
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
                תנאים אלה עודכנו לאחרונה באוקטובר 2025. אנו שומרים לעצמנו את הזכות
                לעדכן תנאים אלה בכל עת. המשך השימוש באתר לאחר עדכון מהווה הסכמה
                לתנאים המעודכנים.
              </Typography>
            </Paper>
          </motion.div>
        </Container>
      </Box>
    </>
  );
};

export default Terms;

