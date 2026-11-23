import React, { useState } from 'react';
import { BackgroundOrbs } from '../components/layout/BackgroundOrbs';
import { Navbar } from '../components/layout/Navbar';
import { MobileTabBar } from '../components/layout/MobileTabBar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { Portfolio } from '../components/sections/Portfolio';
import { About } from '../components/sections/About';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';
import { CinemaLightboxModal } from '../components/modals/CinemaLightboxModal';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

export const HomePage: React.FC = () => {
  const [activeLightboxProject, setActiveLightboxProject] = useState<Project | null>(null);
  const [enquiryProjectType, setEnquiryProjectType] = useState<string>('Video Editing');

  // Trigger Cinema Showreel
  const handleOpenShowreel = () => {
    if (PORTFOLIO_PROJECTS && PORTFOLIO_PROJECTS.length > 0) {
      setActiveLightboxProject(PORTFOLIO_PROJECTS[0]);
    } else {
      setActiveLightboxProject({
        id: "hero-showreel",
        title: "TUSHA.FX — 2026 Creative Showreel Master",
        category: "Showreel",
        primaryCategory: "Showreel",
        description: "Creative Video Editor & Motion Designer showreel master cut featuring commercial campaigns, cinematic color grading, surgical pacing, and narrative continuity.",
        thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80",
        videoUrl: "https://drive.google.com/file/d/1bvauM1Bhr_51R6n4CBqVDBl3H/preview",
        tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
        duration: "01:24",
        fps: "60 FPS",
        resolution: "4K UHD"
      });
    }
  };

  // Trigger Explore Work scroll
  const handleExploreWork = () => {
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Trigger Book Service / Request Similar Edit
  const handleSelectServiceForEnquiry = (serviceOrProjectName: string) => {
    setEnquiryProjectType(serviceOrProjectName);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-obsidian bg-studio-alabaster selection:bg-royalViolet/20 selection:text-royalViolet">
      {/* Spatial Ambient Gradient Orbs */}
      <BackgroundOrbs />

      {/* Floating Liquid Glass Navigation (Desktop Capsule & iOS Top Header) */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col space-y-4">
        {/* Hero Section */}
        <Hero
          onOpenShowreel={handleOpenShowreel}
          onExploreWork={handleExploreWork}
        />

        {/* Services Section (90% Video/Motion, 10% Web) */}
        <Services
          onSelectServiceForEnquiry={handleSelectServiceForEnquiry}
        />

        {/* Featured Portfolio Showcase (Main Attraction) */}
        <Portfolio
          onOpenProject={(project) => setActiveLightboxProject(project)}
        />

        {/* About Me & Software Stack */}
        <About />

        {/* Client Testimonials */}
        <Testimonials />

        {/* Contact & Enquiry */}
        <Contact
          initialProjectType={enquiryProjectType}
        />
      </main>

      {/* Minimalist Liquid Glass Footer */}
      <Footer />

      {/* Native iOS-style Floating Frosted Bottom Tab Bar */}
      <MobileTabBar />

      {/* Cinema Lightbox Modal */}
      <CinemaLightboxModal
        project={activeLightboxProject}
        onClose={() => setActiveLightboxProject(null)}
        onRequestSimilarEdit={(projectTitle) => {
          handleSelectServiceForEnquiry(`Edit style of: ${projectTitle}`);
        }}
      />
    </div>
  );
};
