import React, { useRef, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  Rating,
  IconButton,
} from '@mui/material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';
import gsap from 'gsap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const testimonials = [
  {
    id: 1,
    name: 'דניאל כהן',
    role: 'בעל דירה',
    avatar: '/images/testimonials/avatar1.jpg',
    rating: 5,
    text: 'עבודה מקצועית ברמה הגבוהה ביותר. הצוות היה אדיב, מקצועי ונקי. התוצאה עלתה על כל הציפיות שלנו.',
  },
  {
    id: 2,
    name: 'מיכל לוי',
    role: 'מעצבת פנים',
    avatar: '/images/testimonials/avatar2.jpg',
    rating: 5,
    text: 'שיתוף פעולה מצוין עם הצוות. הם הבינו בדיוק את החזון שלי והוציאו אותו לפועל בצורה מושלמת.',
  },
  {
    id: 3,
    name: 'יוסי אברהם',
    role: 'קבלן בניין',
    avatar: '/images/testimonials/avatar3.jpg',
    rating: 5,
    text: 'עבדתי עם הרבה צבעים בעבר, אבל הצוות הזה הוא ברמה אחרת לגמרי. מקצועיות, דיוק ואיכות ללא פשרות.',
  },
  {
    id: 4,
    name: 'רונית שרון',
    role: 'בעלת עסק',
    avatar: '/images/testimonials/avatar4.jpg',
    rating: 5,
    text: 'שדרגו את החנות שלי בצורה מדהימה. הלקוחות לא מפסיקים להחמיא על העיצוב החדש.',
  },
  {
    id: 5,
    name: 'אבי גולן',
    role: 'מנהל פרויקטים',
    avatar: '/images/testimonials/avatar5.jpg',
    rating: 5,
    text: 'עמידה בלוחות זמנים, מקצועיות ותוצאות מעולות. ממליץ בחום!',
  },
];

const TestimonialCard = ({ testimonial }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const springProps = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(50px)',
    config: { tension: 300, friction: 20 },
  });

  return (
    <animated.div style={springProps} ref={ref}>
      <Box
        sx={{
          p: 4,
          height: '100%',
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: 4,
          border: '1px solid rgba(212,175,55,0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-10px)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 8px 32px rgba(212,175,55,0.1)',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar
            src={testimonial.avatar}
            alt={testimonial.name}
            sx={{
              width: 60,
              height: 60,
              border: '2px solid',
              borderColor: 'primary.main',
            }}
          />
          <Box sx={{ ml: 2 }}>
            <Typography
              variant="h6"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
              }}
            >
              {testimonial.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {testimonial.role}
            </Typography>
          </Box>
        </Box>
        <Rating
          value={testimonial.rating}
          readOnly
          sx={{
            mb: 2,
            '& .MuiRating-iconFilled': {
              color: 'primary.main',
            },
          }}
        />
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            lineHeight: 1.8,
            fontStyle: 'italic',
          }}
        >
          "{testimonial.text}"
        </Typography>
      </Box>
    </animated.div>
  );
};

const Testimonials = () => {
  const containerRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        {
          backgroundPosition: '0% 0%',
        },
        {
          backgroundPosition: '100% 100%',
          duration: 20,
          repeat: -1,
          ease: 'none',
        }
      );
    }
  }, []);

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  return (
    <Box
      ref={containerRef}
      sx={{
        py: 15,
        background: 'linear-gradient(180deg, rgba(10,10,10,1) 0%, rgba(26,26,26,1) 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("/images/pattern.png")',
          opacity: 0.05,
          zIndex: 1,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box ref={ref} sx={{ textAlign: 'center', mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              gutterBottom
              sx={{
                mb: 2,
                background: 'linear-gradient(45deg, #FFFFFF 30%, #D4AF37 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 20px rgba(212,175,55,0.1)',
              }}
            >
              מה הלקוחות אומרים
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 800, mx: 'auto', mb: 8 }}
            >
              הסיפוק של הלקוחות שלנו הוא המדד החשוב ביותר להצלחה שלנו
            </Typography>
          </motion.div>
        </Box>

        <Box sx={{ position: 'relative', px: { xs: 4, md: 8 } }}>
          <IconButton
            ref={navigationPrevRef}
            sx={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              color: 'primary.main',
              bgcolor: 'rgba(26,26,26,0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212,175,55,0.1)',
              '&:hover': {
                bgcolor: 'rgba(26,26,26,0.8)',
              },
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <IconButton
            ref={navigationNextRef}
            sx={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              color: 'primary.main',
              bgcolor: 'rgba(26,26,26,0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212,175,55,0.1)',
              '&:hover': {
                bgcolor: 'rgba(26,26,26,0.8)',
              },
            }}
          >
            <ArrowForwardIcon />
          </IconButton>

          <Swiper
            modules={[Navigation, Autoplay, EffectCoverflow]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              prevEl: navigationPrevRef.current,
              nextEl: navigationNextRef.current,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            effect="coverflow"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = navigationPrevRef.current;
              swiper.params.navigation.nextEl = navigationNextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials; 