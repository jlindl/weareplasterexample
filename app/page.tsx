'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Loader from './components/Loader';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Services from './components/Services';
import Work from './components/Work';
import About from './components/About';
import CTA from './components/CTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loaded) return;

    // Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Custom cursor
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    let mouseX = 0, mouseY = 0;
    let followX = 0, followY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursor) {
        cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animateFollower = () => {
      followX += (mouseX - followX) * 0.1;
      followY += (mouseY - followY) * 0.1;

      if (follower) {
        follower.style.transform = `translate(${followX - 20}px, ${followY - 20}px)`;
      }

      requestAnimationFrame(animateFollower);
    };
    animateFollower();

    // Hover effects for interactive elements
    const interactives = document.querySelectorAll('a, button');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (cursor) cursor.style.transform += ' scale(1.5)';
        if (follower) {
          follower.style.width = '60px';
          follower.style.height = '60px';
          follower.style.borderColor = 'rgba(200,241,53,0.8)';
        }
      });
      el.addEventListener('mouseleave', () => {
        if (follower) {
          follower.style.width = '40px';
          follower.style.height = '40px';
          follower.style.borderColor = 'rgba(200,241,53,0.4)';
        }
      });
    });

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [loaded]);

  return (
    <>
      {/* Custom cursor */}
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Page loader */}
      <Loader onComplete={() => setLoaded(true)} />

      {/* Main content */}
      {loaded && (
        <main style={{ background: 'var(--bg-primary)', overflowX: 'hidden' }}>
          <Navbar />
          <Hero />
          <Manifesto />
          <Services />
          <Work />
          <About />
          <CTA />
          <Footer />
        </main>
      )}
    </>
  );
}
