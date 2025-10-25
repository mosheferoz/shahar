import React, { useState, useEffect } from 'react';
import {
  Box,
  IconButton,
  Drawer,
  Typography,
  Switch,
  FormControlLabel,
  Divider,
  Slider,
  Button,
  Tooltip,
} from '@mui/material';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import CloseIcon from '@mui/icons-material/Close';
import TextIncreaseIcon from '@mui/icons-material/TextIncrease';
import TextDecreaseIcon from '@mui/icons-material/TextDecrease';
import ContrastIcon from '@mui/icons-material/Contrast';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * AccessibilityWidget Component
 * תואם לתקן ישראלי 5568 ו-WCAG 2.1 Level AA
 * 
 * Features:
 * - התאמת גודל טקסט
 * - ניגודיות גבוהה
 * - הדגשת קישורים
 * - הדגשת כותרות
 * - קריאות משופרת
 * - ניווט במקלדת
 */

const AccessibilityWidget = () => {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState({
    fontSize: 100,
    highContrast: false,
    highlightLinks: false,
    highlightHeadings: false,
    readableFont: false,
    textSpacing: false,
    cursorSize: 'normal',
  });

  // טען הגדרות מ-localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('accessibility-settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // שמור הגדרות ל-localStorage
  useEffect(() => {
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
    applySettings(settings);
  }, [settings]);

  const applySettings = (newSettings) => {
    const root = document.documentElement;

    // גודל גופן
    root.style.fontSize = `${newSettings.fontSize}%`;

    // ניגודיות גבוהה
    if (newSettings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // הדגשת קישורים
    if (newSettings.highlightLinks) {
      root.classList.add('highlight-links');
    } else {
      root.classList.remove('highlight-links');
    }

    // הדגשת כותרות
    if (newSettings.highlightHeadings) {
      root.classList.add('highlight-headings');
    } else {
      root.classList.remove('highlight-headings');
    }

    // גופן קריא
    if (newSettings.readableFont) {
      root.classList.add('readable-font');
    } else {
      root.classList.remove('readable-font');
    }

    // מרווח טקסט
    if (newSettings.textSpacing) {
      root.classList.add('text-spacing');
    } else {
      root.classList.remove('text-spacing');
    }

    // גודל סמן
    root.className = root.className.replace(/cursor-\w+/g, '');
    if (newSettings.cursorSize !== 'normal') {
      root.classList.add(`cursor-${newSettings.cursorSize}`);
    }
  };

  const handleToggle = () => {
    setOpen(!open);
  };

  const handleSettingChange = (setting, value) => {
    setSettings((prev) => ({
      ...prev,
      [setting]: value,
    }));
  };

  const resetSettings = () => {
    const defaultSettings = {
      fontSize: 100,
      highContrast: false,
      highlightLinks: false,
      highlightHeadings: false,
      readableFont: false,
      textSpacing: false,
      cursorSize: 'normal',
    };
    setSettings(defaultSettings);
    localStorage.removeItem('accessibility-settings');
  };

  return (
    <>
      {/* כפתור צף לפתיחת תפריט הנגישות */}
      <Tooltip title="תפריט נגישות" arrow placement="left">
        <Box
          component={motion.div}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
          sx={{
            position: 'fixed',
            bottom: 20,
            left: 20,
            zIndex: 9999,
          }}
        >
          <IconButton
            onClick={handleToggle}
            aria-label="פתח תפריט נגישות"
            aria-expanded={open}
            aria-controls="accessibility-drawer"
            sx={{
              bgcolor: 'primary.main',
              color: '#000',
              width: 60,
              height: 60,
              boxShadow: '0 4px 20px rgba(212, 175, 55, 0.4)',
              '&:hover': {
                bgcolor: 'primary.dark',
                transform: 'scale(1.1)',
              },
              '&:focus-visible': {
                outline: '3px solid #fff',
                outlineOffset: '2px',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <AccessibilityNewIcon sx={{ fontSize: 32 }} />
          </IconButton>
        </Box>
      </Tooltip>

      {/* תפריט נגישות */}
      <Drawer
        anchor="left"
        open={open}
        onClose={handleToggle}
        id="accessibility-drawer"
        aria-labelledby="accessibility-title"
        ModalProps={{
          'aria-modal': true,
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '90%', sm: 360 },
            bgcolor: 'background.paper',
            p: 3,
          },
        }}
      >
        <Box role="region" aria-labelledby="accessibility-title">
          {/* כותרת */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography
              id="accessibility-title"
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
              }}
            >
              נגישות
            </Typography>
            <IconButton
              onClick={handleToggle}
              aria-label="סגור תפריט נגישות"
              sx={{
                '&:focus-visible': {
                  outline: '3px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: '2px',
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            התאם את האתר לצרכים שלך בהתאם לתקן ישראלי 5568
          </Typography>

          <Divider sx={{ mb: 3 }} />

          {/* גודל גופן */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
              גודל טקסט
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton
                onClick={() => handleSettingChange('fontSize', Math.max(80, settings.fontSize - 10))}
                aria-label="הקטן טקסט"
                disabled={settings.fontSize <= 80}
              >
                <TextDecreaseIcon />
              </IconButton>
              <Slider
                value={settings.fontSize}
                onChange={(e, value) => handleSettingChange('fontSize', value)}
                min={80}
                max={200}
                step={10}
                aria-label="גודל טקסט"
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `${value}%`}
                sx={{ flex: 1 }}
              />
              <IconButton
                onClick={() => handleSettingChange('fontSize', Math.min(200, settings.fontSize + 10))}
                aria-label="הגדל טקסט"
                disabled={settings.fontSize >= 200}
              >
                <TextIncreaseIcon />
              </IconButton>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, textAlign: 'center' }}>
              {settings.fontSize}%
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* ניגודיות גבוהה */}
          <FormControlLabel
            control={
              <Switch
                checked={settings.highContrast}
                onChange={(e) => handleSettingChange('highContrast', e.target.checked)}
                inputProps={{ 'aria-label': 'ניגודיות גבוהה' }}
              />
            }
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ContrastIcon />
                <Typography>ניגודיות גבוהה</Typography>
              </Box>
            }
            sx={{ mb: 2, width: '100%' }}
          />

          {/* הדגשת קישורים */}
          <FormControlLabel
            control={
              <Switch
                checked={settings.highlightLinks}
                onChange={(e) => handleSettingChange('highlightLinks', e.target.checked)}
                inputProps={{ 'aria-label': 'הדגש קישורים' }}
              />
            }
            label="הדגש קישורים"
            sx={{ mb: 2, width: '100%' }}
          />

          {/* הדגשת כותרות */}
          <FormControlLabel
            control={
              <Switch
                checked={settings.highlightHeadings}
                onChange={(e) => handleSettingChange('highlightHeadings', e.target.checked)}
                inputProps={{ 'aria-label': 'הדגש כותרות' }}
              />
            }
            label="הדגש כותרות"
            sx={{ mb: 2, width: '100%' }}
          />

          {/* גופן קריא */}
          <FormControlLabel
            control={
              <Switch
                checked={settings.readableFont}
                onChange={(e) => handleSettingChange('readableFont', e.target.checked)}
                inputProps={{ 'aria-label': 'גופן קריא' }}
              />
            }
            label="גופן קריא (Arial)"
            sx={{ mb: 2, width: '100%' }}
          />

          {/* מרווח טקסט */}
          <FormControlLabel
            control={
              <Switch
                checked={settings.textSpacing}
                onChange={(e) => handleSettingChange('textSpacing', e.target.checked)}
                inputProps={{ 'aria-label': 'מרווח טקסט מוגדל' }}
              />
            }
            label="מרווח טקסט מוגדל"
            sx={{ mb: 3, width: '100%' }}
          />

          <Divider sx={{ mb: 3 }} />

          {/* כפתור איפוס */}
          <Button
            variant="outlined"
            fullWidth
            onClick={resetSettings}
            startIcon={<RestartAltIcon />}
            sx={{
              py: 1.5,
              '&:focus-visible': {
                outline: '3px solid',
                outlineColor: 'primary.main',
                outlineOffset: '2px',
              },
            }}
          >
            אפס הגדרות
          </Button>

          {/* מידע נוסף */}
          <Box sx={{ mt: 4, p: 2, bgcolor: 'background.default', borderRadius: 2 }}>
            <Typography variant="caption" color="text.secondary">
              <strong>תקן נגישות:</strong> תואם לתקן ישראלי 5568 (WCAG 2.1 Level AA)
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default AccessibilityWidget;

