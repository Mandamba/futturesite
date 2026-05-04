"use client";

import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Highlights from '../components/Highlights';
import About from '../components/About';
import Process from '../components/Process';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import News from '../components/News';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="bg-[#050B1A] text-white overflow-hidden">
      <Header />
      <Hero />
      <Highlights />
      <About />
      <Process />
      <Services />
      <Portfolio />
      <News />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
