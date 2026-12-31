'use client';

import Link from "next/link";
import Image from "next/image";
import styles from '@/styles/Testimonials.module.css';
import { useState, useEffect } from 'react';
import StructuredData from '@/components/StructuredData';
import Header from '@/components/Header';
import { SITE_ORIGIN, phone } from '@/lib/site-contact';
import ScheduleButton from '@/components/ScheduleButton';
import RealScoutHomeSearchLink from '@/components/RealScoutHomeSearchLink';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const reviewSchema = {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy, REALTOR®",
    image: "/drjan-logo.png",
    url: SITE_ORIGIN,
    telephone: "(702) 500-1955",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      addressCountry: "US"
    }
  };

  return (
    <div className={styles.container}>
      <StructuredData type="RealEstateAgent" data={reviewSchema} />

      <Header />

      <div className={`${styles.main} ${isVisible ? styles.fadeIn : ''}`}>
        <section className={styles.testimonialHero}>
          <h1 className={styles.pageTitle}>Client Reviews</h1>
          <p className={styles.pageSubtitle}>
            <a href="https://www.realtor.com/realestateagents/63340593275bf055fedf5ff1" target="_blank" rel="noopener noreferrer">Read Dr. Jan&apos;s client reviews on Realtor.com (4.9 from 51 reviews, December 2026)</a>
          </p>
        </section>

        <section className={styles.testimonialCTA}>
          <h2>Ready to Experience the Sun City Summerlin Lifestyle?</h2>
          <p>Join the many satisfied homeowners who found their perfect home with Dr. Jan Duffy, your 55+ community specialist with 25+ years of Las Vegas real estate experience</p>
          <div className={styles.ctaButtons}>
            <Link href="/properties" className={styles.primaryBtn}>
              View Available Properties
            </Link>
            <ScheduleButton
              type="button"
              className={styles.secondaryBtn}
              aria-label="Schedule a consultation — open Calendly"
            >
              Schedule a Consultation
            </ScheduleButton>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerBranding}>
          <img src="/bhhs-quality-seal-black.png" alt="BHHS Logo" className={styles.footerLogo} />
          <p>&copy; {new Date().getFullYear()} Berkshire Hathaway HomeServices. All rights reserved.</p>
          <p>Berkshire Hathaway HomeServices Nevada Properties · License S.0197614.LLC</p>
          <p>Sun City Summerlin REALTOR® Dr. Jan Duffy - Serving Las Vegas since 2013</p>
          <p>Dr Jan Duffy REALTOR® | CA to LV Relocation Expert @DrJanDuffy</p>
          <p>Dr. Jan Duffy is a Nevada REALTOR® Making Dreams Come True in Las Vegas, Summerlin, Henderson, North Las Vegas, and Spring Valley Nevada. S.0197614.LL</p>
          <p>
            Real Estate Las Vegas, NV{' '}
            <RealScoutHomeSearchLink>Live MLS search (RealScout)</RealScoutHomeSearchLink>
          </p>
        </div>
        <div className={styles.footerLinks}>
          <a href="https://www.bhhs.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
          <a href="https://www.bhhs.com/terms-of-use" target="_blank" rel="noopener noreferrer">Terms of Service</a>
          <a href="https://www.bhhs.com/" target="_blank" rel="noopener noreferrer">BHHS.com</a>
        </div>
        <div className={styles.socialLinks}>
          <h3>Connect With Dr. Jan</h3>
          <div className={styles.socialIcons}>
            <a href="https://www.instagram.com/drjanduffy/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>
            <a href="https://www.facebook.com/DrJanDuffyRealtorCentennialHills/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">👍</a>
            <a href="https://www.pinterest.com/bhhsluxury/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">📌</a>
            <a href="https://www.youtube.com/@DrDuffy" target="_blank" rel="noopener noreferrer" aria-label="YouTube">🎬</a>
            <a href="https://x.com/drjanduffy" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>
            <a href="https://www.linkedin.com/company/lvrmembers/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">💼</a>
            <a href="https://www.tiktok.com/@dr.janduffy" target="_blank" rel="noopener noreferrer" aria-label="TikTok">🎵</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

