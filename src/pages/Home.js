import React, { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Box } from '@mui/material';
import { ParallaxProvider } from 'react-scroll-parallax';
import { useSpring, animated } from '@react-spring/web';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Services from '../components/sections/Services';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import CallToAction from '../components/sections/CallToAction';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const mainRef = useRef(null);
  const [heroRef, heroInView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  // אנימציית כניסה לדף
  const fadeIn = useSpring({
    from: { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 1000 },
  });

  useEffect(() => {
    // יצירת אפקט Parallax לרקע
    const sections = mainRef.current.children;
    Array.from(sections).forEach((section, index) => {
      gsap.fromTo(
        section,
        {
          backgroundPositionY: index % 2 === 0 ? '0%' : '100%',
        },
        {
          backgroundPositionY: index % 2 === 0 ? '100%' : '0%',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    });

    // אפקט Reveal בגלילה
    gsap.utils.toArray('.reveal').forEach((elem) => {
      gsap.fromTo(
        elem,
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: elem,
            start: 'top 80%',
            end: 'bottom 20%',
          },
        }
      );
    });
  }, []);

  return (
    <ParallaxProvider>
      <animated.div style={fadeIn}>
        <Helmet>
          <title>Colors of Heaven - צביעה מקצועית | שירותי צביעה איכותיים | שחר ניסני</title>
          <meta
            name="description"
            content="שירותי צביעה מקצועיים לבתים ועסקים עם שחר ניסני. מומחים בצביעת פנים וחוץ, צביעה דקורטיבית ושיפוץ. קבלו הצעת מחיר חינם עוד היום!"
          />
          
          {/* Structured Data - Schema.org */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Colors of Heaven",
              "alternateName": "Colors of Heaven Painting",
              "image": "https://colorsofheaven.com/logo512.png",
              "description": "שירותי צביעה מקצועיים לבתים ועסקים. מומחים בצביעת פנים וחוץ, צביעה דקורטיבית ושיפוץ.",
              "founder": {
                "@type": "Person",
                "name": "שחר ניסני",
                "alternateName": "Shahar Nissani"
              },
              "telephone": "+972-50-8334188",
              "email": "info@colorsofheaven.com",
              "url": "https://colorsofheaven.com",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "IL",
                "addressLocality": "ישראל"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "addressCountry": "IL"
              },
              "serviceType": [
                "צביעת בתים",
                "צביעה פנים",
                "צביעה חוץ",
                "צביעה דקורטיבית",
                "שיפוץ וצביעה"
              ],
              "areaServed": {
                "@type": "Country",
                "name": "ישראל"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "שירותי צביעה",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "צביעה פנים",
                      "description": "צביעה מקצועית של חדרים, קירות ותקרות בתוך הבית"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "צביעה חוץ",
                      "description": "צביעה חיצונית של בניינים, חזיתות וגדרות עם חומרים עמידים"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "צביעה דקורטיבית",
                      "description": "טכניקות צביעה מיוחדות וציורי קיר אמנותיים"
                    }
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "reviewCount": "50"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday"
                ],
                "opens": "08:00",
                "closes": "18:00"
              },
              "sameAs": [
                "https://www.facebook.com/colorsofheaven",
                "https://www.instagram.com/colorsofheaven"
              ]
            })}
          </script>
          
          {/* Local Business Schema */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://colorsofheaven.com/#business",
              "name": "Colors of Heaven",
              "image": "https://colorsofheaven.com/logo512.png",
              "telephone": "+972-50-8334188",
              "email": "info@colorsofheaven.com",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "IL"
              },
              "priceRange": "$$"
            })}
          </script>
          
          {/* WebSite Schema */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://colorsofheaven.com/#website",
              "url": "https://colorsofheaven.com",
              "name": "Colors of Heaven",
              "description": "שירותי צביעה מקצועיים",
              "inLanguage": "he",
              "publisher": {
                "@type": "Organization",
                "name": "Colors of Heaven",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://colorsofheaven.com/logo512.png"
                }
              },
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://colorsofheaven.com/services?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })}
          </script>
        </Helmet>
        
        <Box ref={mainRef} sx={{ minHeight: '100vh' }}>
          <Box ref={heroRef} className="reveal">
            <Hero />
          </Box>
          
          <Box className="reveal">
            <Features />
          </Box>
          
          <Box className="reveal">
            <Services />
          </Box>
          
          <Box className="reveal">
            <Portfolio />
          </Box>
          
          <Box className="reveal">
            <Testimonials />
          </Box>
          
          <Box className="reveal">
            <CallToAction />
          </Box>
        </Box>
      </animated.div>
    </ParallaxProvider>
  );
};

export default Home; 