"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Play,
  Check,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import FAQAccordion from "@/components/FAQAccordion";
import PortfolioGrid from "@/components/PortfolioGrid";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const [activeDirector, setActiveDirector] = useState(0);

  const directors = [
    {
      name: "The Space Architects",
      role: "Spatial Design Guild",
      subtitle: "Geometric Precision & Modern Spatial Flow",
      image: "/images/service_residential.png",
      quote: "Bespoke design is about alignment, ergonomics, and spatial geometry to craft functional, beautiful homes.",
      bio: "Our design collective brings years of combined experience in luxury residential architecture and custom woodwork to Chandkheda, Ahmedabad. We specialize in layout alignment, ergonomics, and spatial geometry to craft functional, beautiful homes.",
    },
    {
      name: "The Execution Guild",
      role: "Turnkey Contracting & Build",
      subtitle: "Master Carpenters & Contractors",
      image: "/images/service_commercial.png",
      quote: "Every wood joint, metal trim, and modular layout must be mathematically perfect.",
      bio: "Our specialized in-house carpentry guild and contractors execute technical drawings with millimetre-precision. From soft-closing European cabinet hinges to micro-LED cove integrations, we guarantee the built reality is identical to the design render.",
    },
  ];

  const pillars = [
    {
      num: "01",
      title: "Precision Alignment",
      desc: "Every corner, joint, and lighting line is executed with absolute geometric accuracy.",
    },
    {
      num: "02",
      title: "Material Sincerity",
      desc: "We utilize natural timbers, rich veneers, raw stones, and custom metals with no faux finishes.",
    },
    {
      num: "03",
      title: "Contextual Design",
      desc: "Bespoke spatial design centered around your family's daily rituals and habits.",
    },
  ];

  const serviceCategories = [
    {
      title: "Residential Turnkey Execution",
      desc: "Bespoke home interiors custom-tailored to your family. We manage spatial layout drafting, material sourcing, cabinetry, and on-site build coordinates.",
      image: "/images/service_residential.png",
      includes: [
        "Complete spatial layout plans (₹ 150 / Sq.ft)",
        "Premium veneer paneling & flush woodwork",
        "Bespoke wardrobe systems & luxury glass dividers",
        "Turnkey execution oversight & material audits",
      ],
    },
    {
      title: "Modular Kitchen Planning & Systems",
      desc: "Sleek, modular kitchen layouts designed for efficiency. Engineered using moisture-resistant materials and Austrian/German runner hardware.",
      image: "/images/portfolio_project3.png",
      includes: [
        "Modular kitchen cabinet systems (₹ 2.50 L / Unit)",
        "Austrian Blum/Hettich soft-closing runners",
        "Custom quartz & composite stone countertops",
        "Built-in kitchen appliance integrations",
      ],
    },
    {
      title: "Commercial Workspace Interiors",
      desc: "High-performance offices designed to increase focus and productivity. Complete cabin fit-outs, acoustic panels, and glass partitions.",
      image: "/images/service_commercial.png",
      includes: [
        "Ergonomic desk and workstation spacing",
        "Acoustic false ceiling configurations",
        "Sleek reception area and conference lounges",
        "MEP, network, and task-lighting mapping",
      ],
    },
    {
      title: "Complete Design Blueprints",
      desc: "Comprehensive architecture and layout drafts, including technical joinery mockups, electrical plans, and photorealistic 3D rendering sets.",
      image: "/images/about_story.png",
      includes: [
        "Detailed floorplans & elevations (₹ 150 / Sq.ft)",
        "Photorealistic 3D interior design renders",
        "Material moodboards & detailed specifications",
        "Electrical, plumbing, and HVAC coordinates",
      ],
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Discovery Audit",
      desc: "We visit your site in Chandkheda, analyze light angles, take precise measurements, and align on budget scope.",
    },
    {
      num: "02",
      title: "Concept Renderings",
      desc: "We develop floorplans, photorealistic 3D layouts, and present material moodboards (veneers, stone swatches).",
    },
    {
      num: "03",
      title: "Technical Drafting",
      desc: "We output comprehensive construction drawings, MEP details, and cabinet joinery specifications.",
    },
    {
      num: "04",
      title: "Turnkey Build",
      desc: "Our project managers oversee site work daily, ensuring carpentry lines are flush and hardware operates smoothly.",
    },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Studio Address",
      details: "O-402, Devanandan Parishar-2, Near Adalaj Circle, Zundal Adalaj Highway, Chandkheda, Ahmedabad - 382424",
    },
    {
      icon: Phone,
      title: "Call Us Direct",
      details: "+91 98452 54610",
      href: "tel:+919845254610",
    },
    {
      icon: Mail,
      title: "Email Inquiries",
      details: "inquiry@63degreespace.com",
      href: "mailto:inquiry@63degreespace.com",
    },
    {
      icon: Clock,
      title: "Studio Hours",
      details: "Monday to Saturday, 9:30 AM to 7:30 PM. Closed on Sundays.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    "name": "63degree The Space",
    "image": "https://63degreespace.com/images/hero_home.png",
    "@id": "https://63degreespace.com/#identity",
    "url": "https://63degreespace.com",
    "telephone": "+919845254610",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "O-402, Devanandan Parishar-2, Near Adalaj Circle, Zundal Adalaj Highway, Chandkheda",
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "382424",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 23.1244,
      "longitude": 72.5808
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:30",
      "closes": "19:30"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-brand-bg-light">
        {/* 1. Hero Section */}
        <section id="home" className="relative min-h-[100dvh] flex flex-col justify-center pt-18">
          {/* Full-bleed background image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero_home.png"
              alt="Premium home interior with modular wardrobe, designed by 63degree The Space in Ahmedabad"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Dark gradient scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-brand-bg-dark/85 via-brand-bg-dark/60 to-brand-bg-dark/85 md:bg-gradient-to-r md:from-brand-bg-dark/80 md:via-brand-bg-dark/45 md:to-transparent" />
          </div>

          <div className="max-w-[1400px] w-full mx-auto px-4 md:px-8 z-10 relative flex flex-col justify-between flex-grow pt-28 pb-8">
            {/* Vertical centered text block */}
            <div className="max-w-2xl text-brand-bg-light my-auto">
              <Reveal y={15} duration={0.8}>
                <h1 className="text-serif text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.1] mb-6">
                  Bespoke Design.
                  <br />
                  Seamless Execution.
                </h1>
              </Reveal>

              <Reveal y={15} delay={0.2} duration={0.8}>
                <p className="text-sm md:text-base font-light text-brand-bg-light/80 leading-relaxed mb-8 max-w-[45ch]">
                  We design premium interior spaces in Chandkheda, Ahmedabad, balancing high-quality modular kitchens with bespoke architectural woodwork and turnkey execution.
                </p>
              </Reveal>

              <Reveal y={15} delay={0.4} duration={0.8}>
                <div className="flex flex-wrap items-center gap-4">
                  {/* Premium Button-in-Button CTA */}
                  <a
                    href="#contact"
                    className="group inline-flex items-center justify-between gap-4 bg-brand-accent text-brand-bg-light text-xs uppercase tracking-[0.15em] font-semibold pl-6 pr-2 py-2 transition-all duration-300 rounded-none active:scale-98"
                  >
                    <span>Book a Consultation</span>
                    <span className="w-8 h-8 flex items-center justify-center bg-brand-bg-light/10 text-brand-bg-light border-l border-white/10 transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight size={14} />
                    </span>
                  </a>
                  <a
                    href="#portfolio"
                    className="group inline-flex items-center justify-between gap-4 bg-brand-bg-dark/20 backdrop-blur-sm border border-brand-bg-light/20 text-brand-bg-light text-xs uppercase tracking-[0.15em] font-semibold pl-6 pr-2 py-2 transition-all duration-300 rounded-none hover:border-brand-accent active:scale-98"
                  >
                    <span>Browse Catalogue</span>
                    <span className="w-8 h-8 flex items-center justify-center bg-brand-bg-light/10 text-brand-bg-light border-l border-white/10 transition-transform duration-300 group-hover:translate-x-1">
                      <Play size={12} className="fill-current" />
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Floating Info Card (Aligned at the bottom-left of the container) */}
            <div className="w-fit hidden sm:block mt-8">
              <Reveal y={10} delay={0.6} className="bg-brand-bg-dark/60 backdrop-blur-md border border-brand-bg-light/10 text-brand-bg-light p-5 max-w-[260px] rounded-none">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-1">
                  Latest Project
                </span>
                <p className="text-serif text-sm font-light leading-snug">
                  Chandkheda Villa -- bespoke fluted timber paneling and geometric kitchen layout.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-brand-bg-light/40 pointer-events-none hidden sm:flex">
            <span className="text-[8px] uppercase tracking-[0.25em] font-semibold">Scroll</span>
            <div className="w-5 h-8 border border-brand-bg-light/20 rounded-full flex justify-center p-1">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1 h-1.5 bg-brand-accent rounded-full"
              />
            </div>
          </div>
        </section>

        {/* 3. About Section */}
        <section id="about" className="relative overflow-hidden py-16 md:py-32 bg-brand-bg-light">
          {/* Subtle background architectural elevation sketch */}
          <div className="absolute right-0 top-1/4 w-full max-w-[500px] h-[500px] pointer-events-none opacity-[0.03] text-brand-bg-dark z-0 select-none">
            <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-full h-full">
              {/* Perspective vanishing lines */}
              <line x1="50" y1="350" x2="350" y2="350" />
              <line x1="50" y1="350" x2="200" y2="100" strokeDasharray="3 3" />
              <line x1="350" y1="350" x2="200" y2="100" strokeDasharray="3 3" />
              {/* Building block 1 */}
              <rect x="100" y="200" width="80" height="150" />
              <line x1="100" y1="200" x2="150" y2="160" />
              <line x1="180" y1="200" x2="230" y2="160" />
              <line x1="150" y1="160" x2="230" y2="160" />
              <line x1="230" y1="160" x2="230" y2="310" />
              {/* Building block 2 (tall) */}
              <rect x="220" y="120" width="100" height="230" />
              <line x1="220" y1="120" x2="260" y2="80" />
              <line x1="320" y1="120" x2="360" y2="80" />
              <line x1="260" y1="80" x2="360" y2="80" />
              <line x1="360" y1="80" x2="360" y2="290" />
              {/* Structural grid lines & markers */}
              <line x1="20" y1="50" x2="20" y2="380" strokeDasharray="1 4" />
              <line x1="20" y1="380" x2="380" y2="380" strokeDasharray="1 4" />
              <circle cx="20" cy="50" r="3" fill="currentColor" />
              <circle cx="20" cy="380" r="3" fill="currentColor" />
              <circle cx="380" cy="380" r="3" fill="currentColor" />
              <text x="30" y="60" fontSize="8" className="font-mono" fill="currentColor">EL. +24.500</text>
              <text x="30" y="370" fontSize="8" className="font-mono" fill="currentColor">EL. +0.000</text>
              {/* Dimension lines */}
              <line x1="100" y1="365" x2="320" y2="365" />
              <line x1="100" y1="360" x2="100" y2="370" />
              <line x1="320" y1="360" x2="320" y2="370" />
              <text x="180" y="360" fontSize="8" className="font-mono" fill="currentColor">22,000 mm</text>
            </svg>
          </div>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col gap-28">
            {/* Story Grid - Wide Editorial Intro */}
            <div className="flex flex-col gap-12">
              <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block">
                About Studio
              </span>
              <Reveal y={15}>
                <h2 className="text-serif text-3xl md:text-5xl lg:text-6xl font-light text-brand-bg-dark leading-[1.1] max-w-5xl">
                  We believe spaces shape rituals. Our designs balance architecture and materials.
                </h2>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-6 flex flex-col gap-6 order-2 lg:order-1">
                <Reveal y={15} delay={0.1}>
                  <p className="text-brand-grey text-sm md:text-base leading-relaxed">
                    Established in 2024, 63degree The Space specializes in premium residential, commercial, and modular interior spaces in Chandkheda, Ahmedabad. Working as a collective guild of designers and master execution craftsmen, we deliver end-to-end space planning, custom modular kitchens, and full-service turnkey contracting.
                  </p>
                </Reveal>
                <Reveal y={15} delay={0.2}>
                  <p className="text-brand-grey text-sm md:text-base leading-relaxed">
                    Our process leverages architectural geometry and mathematical precision to maximize spatial flow and natural light. By integrating our designs with our in-house carpentry guild and modular manufacturing partners, we guarantee that the physical outcome matches the 3D blueprints exactly.
                  </p>
                </Reveal>

                {/* Inline Compact Stat Counter */}
                <div className="grid grid-cols-2 gap-x-8 gap-y-6 mt-6 pt-6 border-t border-brand-bg-dark/10">
                  <div className="flex flex-col">
                    <span className="text-serif text-3xl md:text-4xl font-light text-brand-accent tracking-tight">10+</span>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-brand-grey mt-1">Years of Experience</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-serif text-3xl md:text-4xl font-light text-brand-accent tracking-tight">150+</span>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-brand-grey mt-1">Spaces Designed</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-serif text-3xl md:text-4xl font-light text-brand-accent tracking-tight">12</span>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-brand-grey mt-1">Expert Architects</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-serif text-3xl md:text-4xl font-light text-brand-accent tracking-tight">100%</span>
                    <span className="text-[9px] uppercase tracking-[0.15em] text-brand-grey mt-1">Client Satisfaction</span>
                  </div>
                </div>
              </div>

              {/* Mobile Viewport: Single elegant bezel card */}
              <div className="block lg:hidden w-full order-1">
                <Reveal y={15} className="relative aspect-[4/3] w-full bg-brand-bg-dark/5 p-2 border border-brand-bg-dark/10 rounded-none">
                  <div className="relative w-full h-full border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src="/images/about_story.png"
                      alt="63degree The Space design samples"
                      fill
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>

              {/* Desktop Viewport: Architectural Z-Axis Cascade */}
              <div className="hidden lg:flex lg:col-span-6 relative min-h-[500px] items-center justify-center order-1 lg:order-2">
                {/* Background Card (Tilted Left) */}
                <div className="absolute w-[220px] aspect-[3/4] bg-brand-bg-dark/5 p-1.5 border border-brand-bg-dark/10 rounded-none z-10 transition-spring hover:-translate-y-4 hover:-rotate-6 -translate-x-16 -translate-y-12 -rotate-6 group">
                  <div className="relative w-full h-full border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src="/images/service_residential.png"
                      alt="Tactile residential interior sample"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Middle Card (Tilted Right) */}
                <div className="absolute w-[220px] aspect-[3/4] bg-brand-bg-dark/5 p-1.5 border border-brand-bg-dark/10 rounded-none z-20 transition-spring hover:-translate-y-4 hover:rotate-6 translate-x-16 translate-y-12 rotate-6 group">
                  <div className="relative w-full h-full border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src="/images/service_commercial.png"
                      alt="Tactile office workspace sample"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Top Card (Center offset) */}
                <div className="absolute w-[220px] aspect-[3/4] bg-brand-bg-dark/5 p-2 border border-brand-bg-dark/15 rounded-none z-25 transition-spring hover:-translate-y-6 hover:rotate-0 -translate-y-2 -rotate-2 shadow-lg group">
                  <div className="relative w-full h-full border border-brand-bg-dark/15 overflow-hidden rounded-t-[100px] rounded-br-[50px]">
                    <Image
                      src="/images/about_story.png"
                      alt="63degree The Space design samples"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Design Philosophy Pillars */}
            <div className="border-t border-brand-bg-dark/5 pt-20">
              <div className="mb-12">
                <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-1">
                  Design Philosophy
                </span>
                <Reveal y={10}>
                  <h3 className="text-serif text-2xl md:text-3xl font-light text-brand-bg-dark">
                    Pillars of Our Practice
                  </h3>
                </Reveal>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                {pillars.map((pillar, idx) => (
                  <Reveal key={idx} delay={idx * 0.1} y={10}>
                    <div className="flex flex-col gap-3">
                      <span className="text-serif text-3xl font-light italic text-brand-accent block">
                        {pillar.num}
                      </span>
                      <h4 className="text-serif text-lg font-medium text-brand-bg-dark">
                        {pillar.title}
                      </h4>
                      <p className="text-brand-grey text-xs md:text-sm leading-relaxed max-w-[32ch]">
                        {pillar.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Interactive Leadership Tabs */}
            <div className="border-t border-brand-bg-dark/5 pt-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left side: Selector list */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-brand-accent font-semibold block mb-2">
                    Design Founders
                  </span>
                  <h3 className="text-serif text-2xl md:text-3xl font-light text-brand-bg-dark mb-6">
                    Leadership
                  </h3>
                  
                  <div className="flex flex-col gap-3">
                    {directors.map((dir, idx) => {
                      const isActive = activeDirector === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setActiveDirector(idx)}
                          className={`text-left border p-6 rounded-none transition-spring w-full relative ${
                            isActive
                              ? "bg-brand-bg-dark text-brand-bg-light border-brand-bg-dark"
                              : "bg-brand-bg-light text-brand-bg-dark border-brand-bg-dark/10 hover:border-brand-accent/30 hover:bg-brand-bg-dark/[0.01]"
                          }`}
                        >
                          <span className={`text-[10px] uppercase tracking-widest font-semibold block mb-1 ${isActive ? "text-brand-accent" : "text-brand-grey"}`}>
                            0{idx + 1} / {idx === 0 ? "Principal" : "Build Guild"}
                          </span>
                          <span className="text-serif text-xl block font-medium">
                            {dir.name}
                          </span>
                          <span className={`text-xs block mt-1 ${isActive ? "text-brand-bg-light/60" : "text-brand-grey"}`}>
                            {dir.role}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: Detailed presentation in a double-bezel window */}
                <div className="lg:col-span-7 border border-brand-bg-dark/10 p-2 bg-brand-bg-dark/5 rounded-none">
                  <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-6 md:p-8 rounded-none min-h-[340px] flex flex-col sm:flex-row gap-8 justify-between">
                    <div className="relative aspect-[3/4] w-full sm:w-[180px] overflow-hidden border border-brand-bg-dark/15 flex-shrink-0">
                      <Image
                        src={directors[activeDirector].image}
                        alt={directors[activeDirector].name}
                        fill
                        className="object-cover"
                        key={activeDirector} // Re-animate image transition
                      />
                    </div>
                    
                    <div className="flex flex-col justify-between flex-grow">
                      <div>
                        <span className="text-[9px] uppercase tracking-[0.25em] text-brand-accent font-semibold block mb-2">
                          {directors[activeDirector].subtitle}
                        </span>
                        <h4 className="text-serif text-2xl font-light text-brand-bg-dark mb-3">
                          {directors[activeDirector].name}
                        </h4>
                        <p className="text-serif text-sm italic text-brand-bg-dark/80 border-l border-brand-accent pl-4 mb-4 font-light leading-relaxed">
                          &ldquo;{directors[activeDirector].quote}&rdquo;
                        </p>
                        <p className="text-brand-grey text-xs leading-relaxed">
                          {directors[activeDirector].bio}
                        </p>
                      </div>
                      
                      <div className="mt-6 border-t border-brand-bg-dark/5 pt-4 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-grey">
                        <span>Ahmedabad Studio</span>
                        <a href="#contact" className="text-brand-accent hover:text-brand-bg-dark transition-colors">
                          Enquire Commission &rarr;
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Section */}
        <section id="services" className="relative overflow-hidden py-16 md:py-32 border-t border-brand-bg-dark/5 bg-brand-bg-light">
          {/* Subtle floor plan background sketch */}
          <div className="absolute left-0 top-1/4 w-full max-w-[600px] h-[600px] pointer-events-none opacity-[0.025] text-brand-bg-dark z-0 select-none">
            <svg viewBox="0 0 500 500" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-full h-full">
              {/* Outer Walls */}
              <rect x="50" y="50" width="400" height="400" strokeWidth="1.6" />
              {/* Inner Walls */}
              <line x1="250" y1="50" x2="250" y2="450" strokeWidth="1.2" />
              <line x1="50" y1="280" x2="250" y2="280" strokeWidth="1.2" />
              <line x1="250" y1="200" x2="450" y2="200" strokeWidth="1.2" />
              {/* Door Swing 1 */}
              <path d="M 250,150 A 50,50 0 0,1 200,100" strokeDasharray="3 3" />
              <line x1="250" y1="100" x2="250" y2="150" />
              <line x1="250" y1="150" x2="200" y2="150" />
              {/* Door Swing 2 */}
              <path d="M 150,280 A 50,50 0 0,0 200,330" strokeDasharray="3 3" />
              <line x1="200" y1="280" x2="150" y2="280" />
              <line x1="150" y1="280" x2="150" y2="330" />
              {/* Furniture outline (Dining Table & Chairs) */}
              <rect x="100" y="100" width="80" height="120" rx="10" />
              <circle cx="140" cy="80" r="12" />
              <circle cx="140" cy="240" r="12" />
              <circle cx="70" cy="130" r="12" />
              <circle cx="70" cy="190" r="12" />
              <circle cx="210" cy="130" r="12" />
              <circle cx="210" cy="190" r="12" />
              {/* Column Grid Markers */}
              <line x1="20" y1="280" x2="480" y2="280" strokeDasharray="5 5" />
              <line x1="250" y1="20" x2="250" y2="480" strokeDasharray="5 5" />
              <circle cx="250" cy="280" r="4" fill="currentColor" />
              <text x="260" y="275" fontSize="10" className="font-mono" fill="currentColor">GRID A-4</text>
            </svg>
          </div>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col gap-28">
            {/* Intro text */}
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                Our Services
              </span>
              <Reveal y={15}>
                <h2 className="text-serif text-3xl md:text-4xl font-light text-brand-bg-dark">
                  Comprehensive Design Deliverables
                </h2>
              </Reveal>
            </div>

            {/* Service categories: Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Card 1: Residential Interiors (Spans 2 columns on desktop) */}
              <div className="md:col-span-2 border border-brand-bg-dark/10 p-1.5 bg-brand-bg-dark/[0.02] rounded-none flex flex-col justify-between h-full transition-spring hover:border-brand-accent/30 hover:bg-brand-bg-dark/[0.04] group">
                <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-8 rounded-none h-full flex flex-col md:flex-row gap-8 justify-between">
                  <div className="flex flex-col justify-between md:w-1/2">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                        01 / Spatial Architecture
                      </span>
                      <h3 className="text-serif text-2xl font-light text-brand-bg-dark mb-4">
                        {serviceCategories[0].title}
                      </h3>
                      <p className="text-brand-grey text-sm leading-relaxed mb-6">
                        {serviceCategories[0].desc}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {serviceCategories[0].includes.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-brand-grey">
                          <Check size={14} strokeWidth={1.5} className="text-brand-accent flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:w-1/2 relative aspect-[4/3] md:aspect-auto flex-grow border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src={serviceCategories[0].image}
                      alt={serviceCategories[0].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Card 2: Commercial Workspaces (Spans 1 column on desktop) */}
              <div className="md:col-span-1 border border-brand-bg-dark/10 p-1.5 bg-brand-bg-dark/[0.02] rounded-none flex flex-col justify-between h-full transition-spring hover:border-brand-accent/30 hover:bg-brand-bg-dark/[0.04] group">
                <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-8 rounded-none h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                      02 / Workspaces
                    </span>
                    <h3 className="text-serif text-2xl font-light text-brand-bg-dark mb-4">
                      {serviceCategories[1].title}
                    </h3>
                    <p className="text-brand-grey text-sm leading-relaxed mb-6">
                      {serviceCategories[1].desc}
                    </p>
                  </div>
                  <div className="relative aspect-[16/10] w-full border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src={serviceCategories[1].image}
                      alt={serviceCategories[1].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 20vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Card 3: Modular Cabinet Engineering (Spans 1 column on desktop) */}
              <div className="md:col-span-1 border border-brand-bg-dark/10 p-1.5 bg-brand-bg-dark/[0.02] rounded-none flex flex-col justify-between h-full transition-spring hover:border-brand-accent/30 hover:bg-brand-bg-dark/[0.04] group">
                <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-8 rounded-none h-full flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                      03 / Cabinet Systems
                    </span>
                    <h3 className="text-serif text-2xl font-light text-brand-bg-dark mb-4">
                      {serviceCategories[2].title}
                    </h3>
                    <p className="text-brand-grey text-sm leading-relaxed mb-6">
                      {serviceCategories[2].desc}
                    </p>
                  </div>
                  <div className="relative aspect-[16/10] w-full border border-brand-bg-dark/15 overflow-hidden">
                    <Image
                      src={serviceCategories[2].image}
                      alt={serviceCategories[2].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 20vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>

              {/* Card 4: Turnkey Contracting (Spans 2 columns on desktop) */}
              <div className="md:col-span-2 border border-brand-bg-dark/10 p-1.5 bg-brand-bg-dark/[0.02] rounded-none flex flex-col justify-between h-full transition-spring hover:border-brand-accent/30 hover:bg-brand-bg-dark/[0.04] group">
                <div className="bg-brand-bg-light border border-brand-bg-dark/10 p-8 rounded-none h-full flex flex-col md:flex-row gap-8 justify-between">
                  <div className="md:w-1/2 relative aspect-[4/3] md:aspect-auto flex-grow border border-brand-bg-dark/15 overflow-hidden order-2 md:order-1">
                    <Image
                      src={serviceCategories[3].image}
                      alt={serviceCategories[3].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-between md:w-1/2 order-1 md:order-2">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                        04 / Execution Control
                      </span>
                      <h3 className="text-serif text-2xl font-light text-brand-bg-dark mb-4">
                        {serviceCategories[3].title}
                      </h3>
                      <p className="text-brand-grey text-sm leading-relaxed mb-6">
                        {serviceCategories[3].desc}
                      </p>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {serviceCategories[3].includes.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex gap-2 text-xs text-brand-grey">
                          <Check size={14} strokeWidth={1.5} className="text-brand-accent flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            {/* FAQ Accordion */}
            <div className="border-t border-brand-bg-dark/5 pt-24">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-[11px] uppercase tracking-[0.18em] text-brand-accent font-semibold block mb-2">
                  Common Inquiries
                </span>
                <Reveal y={15}>
                  <h3 className="text-serif text-2xl md:text-3xl font-light text-brand-bg-dark">
                    Frequently Asked Questions
                  </h3>
                </Reveal>
              </div>
              <FAQAccordion />
            </div>

            {/* Architectural Process Steps Timeline */}
            <div className="border-t border-brand-bg-dark/5 pt-24">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-[11px] uppercase tracking-[0.18em] text-brand-accent font-semibold block mb-2">
                  Timeline
                </span>
                <Reveal y={15}>
                  <h3 className="text-serif text-2xl md:text-3xl font-light text-brand-bg-dark">
                    Our Architectural Process
                  </h3>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[1px] bg-brand-bg-dark/10 z-0" />
                {steps.map((step, idx) => (
                  <Reveal key={idx} delay={idx * 0.1} y={15} className="z-10 relative">
                    <div className="border border-brand-bg-dark/5 p-1 bg-brand-bg-dark/[0.01] rounded-none h-full transition-spring hover:border-brand-accent/25 hover:bg-brand-bg-dark/[0.03]">
                      <div className="border border-brand-bg-dark/10 bg-brand-bg-light p-6 rounded-none h-full">
                        <span className="text-serif text-5xl font-light text-brand-accent/25 block mb-4">
                          {step.num}
                        </span>
                        <h4 className="text-serif text-lg font-medium text-brand-bg-dark mb-2">
                          {step.title}
                        </h4>
                        <p className="text-brand-grey text-xs leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

          </div>
        </section>



        {/* 6. Portfolio Section (Dark Theme break) */}
        <section id="portfolio" className="relative overflow-hidden bg-brand-bg-dark text-brand-bg-light py-16 md:py-32">
          {/* Subtle CAD elevation background sketch */}
          <div className="absolute right-10 bottom-10 w-full max-w-[450px] h-[450px] pointer-events-none opacity-[0.02] text-brand-bg-light z-0 select-none">
            <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-full h-full">
              {/* Chair profile */}
              {/* Seat & back frames */}
              <path d="M 100,280 L 260,280 L 280,140 L 240,140 Z" strokeWidth="1.2" />
              <line x1="120" y1="280" x2="120" y2="340" />
              <line x1="240" y1="280" x2="240" y2="340" />
              <line x1="100" y1="280" x2="80" y2="220" />
              <line x1="80" y1="220" x2="220" y2="220" />
              <line x1="220" y1="220" x2="240" y2="280" />
              {/* Back cushion profile */}
              <rect x="245" y="150" width="30" height="120" transform="rotate(7, 245, 150)" rx="4" />
              {/* Seat cushion profile */}
              <rect x="120" y="270" width="130" height="15" rx="3" />
              {/* Dimension ticks */}
              <line x1="70" y1="140" x2="70" y2="340" />
              <line x1="65" y1="140" x2="75" y2="140" />
              <line x1="65" y1="340" x2="75" y2="340" />
              <text x="45" y="245" fontSize="10" className="font-mono" fill="currentColor" transform="rotate(-90, 45, 245)">850 mm</text>
              
              <line x1="80" y1="360" x2="280" y2="360" />
              <line x1="80" y1="355" x2="80" y2="365" />
              <line x1="280" y1="355" x2="280" y2="365" />
              <text x="165" y="380" fontSize="10" className="font-mono" fill="currentColor">900 mm</text>
            </svg>
          </div>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8">
            <div className="max-w-2xl mb-16">
              <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-3">
                Selected Work
              </span>
              <Reveal y={15}>
                <h2 className="text-serif text-3xl md:text-4xl lg:text-5xl font-light text-brand-bg-light leading-tight">
                  Timeless Spaces Built locally
                </h2>
              </Reveal>
            </div>

            {/* Filterable Portfolio Grid */}
            <PortfolioGrid />
          </div>
        </section>



        {/* 9. Contact Section & Map Frame */}
        <section id="contact" className="relative overflow-hidden py-16 md:py-32 border-t border-brand-bg-dark/5 bg-brand-bg-light">
          {/* Subtle drafting tool background sketch */}
          <div className="absolute left-10 top-1/4 w-full max-w-[500px] h-[500px] pointer-events-none opacity-[0.025] text-brand-bg-dark z-0 select-none">
            <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-full h-full">
              {/* Drafting Compass */}
              <line x1="200" y1="50" x2="130" y2="280" strokeWidth="1.5" />
              <line x1="200" y1="50" x2="270" y2="280" strokeWidth="1.5" />
              <circle cx="200" cy="50" r="8" fill="currentColor" />
              {/* Compass hinge joint and adjustments */}
              <circle cx="200" cy="50" r="4" fill="white" />
              <line x1="160" y1="160" x2="240" y2="160" strokeWidth="1.2" />
              <circle cx="200" cy="160" r="5" fill="currentColor" />
              {/* Arc being drawn */}
              <path d="M 110,280 A 100,100 0 0,0 290,280" strokeDasharray="4 4" strokeWidth="1" />
              {/* Angle measurements */}
              <line x1="200" y1="50" x2="200" y2="320" strokeDasharray="2 2" />
              <text x="210" y="120" fontSize="8" className="font-mono" fill="currentColor">θ = 63.00°</text>
              {/* Technical labels */}
              <text x="50" y="330" fontSize="8" className="font-mono" fill="currentColor">63DEGREE SPACE -- INTERIOR DETAIL STYLES</text>
              <text x="50" y="345" fontSize="8" className="font-mono" fill="currentColor">SCALE 1:20 | ALL DIMENSIONS IN MM</text>
            </svg>
          </div>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex flex-col gap-24">
            {/* Intro text */}
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.2em] text-brand-accent font-semibold block mb-2">
                Contact Us
              </span>
              <Reveal y={15}>
                <h2 className="text-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-bg-dark">
                  Let&apos;s build your space.
                </h2>
              </Reveal>
            </div>

            {/* Forms and details grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              {/* Left Column: Details */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                <div className="border border-brand-bg-dark/10 rounded-none overflow-hidden divide-y divide-brand-bg-dark/10">
                  {contactInfo.map((info, idx) => {
                    const Icon = info.icon;
                    return (
                      <Reveal key={idx} delay={idx * 0.05} y={10} className="flex gap-5 p-6 bg-brand-bg-dark/[0.01] hover:bg-brand-bg-dark/[0.02] transition-colors items-center">
                        <div className="w-10 h-10 bg-brand-bg-dark/5 flex items-center justify-center text-brand-accent flex-shrink-0 border border-brand-bg-dark/5">
                          <Icon size={18} strokeWidth={1.2} />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] uppercase tracking-widest text-brand-grey font-semibold">
                            {info.title}
                          </span>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-sm font-serif text-brand-bg-dark hover:text-brand-accent transition-colors leading-normal"
                            >
                              {info.details}
                            </a>
                          ) : (
                            <span className="text-sm font-serif text-brand-bg-dark leading-normal">
                              {info.details}
                            </span>
                          )}
                        </div>
                      </Reveal>
                    );
                  })}
                </div>

                {/* Direct WhatsApp Chat Action (Premium Button-in-Button layout) */}
                <Reveal y={15} delay={0.4} className="border-t border-brand-bg-dark/10 pt-8 mt-4">
                  <a
                    href="https://wa.me/919845254610"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-4 bg-[#25D366] text-white text-xs uppercase tracking-[0.15em] font-semibold pl-6 pr-2 py-2 transition-all rounded-none shadow-sm active:scale-98"
                  >
                    <span>Chat on WhatsApp</span>
                    <span className="w-8 h-8 flex items-center justify-center bg-white/10 text-white border-l border-white/15 transition-transform duration-300 group-hover:translate-x-1">
                      <MessageSquare size={16} />
                    </span>
                  </a>
                </Reveal>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <Reveal y={15} delay={0.2}>
                  <ContactForm />
                </Reveal>
              </div>
            </div>

            {/* Stylized Grayscaled Google Map Frame inside a Double Bezel Enclosure */}
            <div className="w-full bg-brand-bg-dark/5 p-2 border border-brand-bg-dark/10 rounded-none">
              <div className="w-full h-[450px] relative border border-brand-bg-dark/15 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.7571343714936!2d72.5807954153922!3d23.12437611832049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e83ca5aaaaaab%3A0x6b77ad712e557b!2sDevanandan%20Parishar-2!5e0!3m2!1sen!2sin!4v1721334000000!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0, filter: "grayscale(1) invert(0.08) contrast(1.1)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="63degree The Space Studio Location Map, Chandkheda, Ahmedabad"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
