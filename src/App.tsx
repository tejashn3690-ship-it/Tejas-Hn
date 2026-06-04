import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  Clock,
  Sparkle,
  ArrowRight,
  Sparkles,
  Download,
  CheckCircle,
  Star,
  BookOpen,
  Award,
  Search,
  Instagram,
  Compass,
  ArrowRightLeft,
  Mail,
  MapPin,
  ChevronRight,
  Sun,
  Moon,
  Home,
  Utensils,
  Book,
  Layout,
  Briefcase,
  Landmark
} from "lucide-react";

import { SERVICES_DATA, PROJECTS_DATA, TESTIMONIALS_DATA, BLOG_POSTS, TEAM_MEMBERS } from "./data";
import { BlogPost, Service, Project } from "./types";

import PortfolioGallery from "./components/PortfolioGallery";
import MaterialSelector from "./components/MaterialSelector";
import CostEstimator from "./components/CostEstimator";
import AIInquiryForm from "./components/AIInquiryForm";
import ConsultationBooker from "./components/ConsultationBooker";

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [carrierInquiryNotes, setCarrierInquiryNotes] = useState<string>("");

  // Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactType, setContactType] = useState("Villas");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter States
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Brochure Download States
  const [brochureEmail, setBrochureEmail] = useState("");
  const [brochureName, setBrochureName] = useState("");
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  // Style Matcher interactive states
  const [userMatchRoom, setUserMatchRoom] = useState<string>("Living Room");
  const [userMatchFloor, setUserMatchFloor] = useState<string>("Diana Italian Beige Marble");
  const [userMatchTimber, setUserMatchTimber] = useState<string>("Seasoned Golden Teakwood");
  const [userMatchAccent, setUserMatchAccent] = useState<string>("Warm Dimmed LED Bays");

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80",
      title: "Transforming Spaces Into Timeless Experiences",
      sub: "Bespoke Architecture & Interior Designs for fine Homes, Villas, & Commercial retreats."
    },
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      title: "Handcrafted Luxury, Italian Precision",
      sub: "Exquisite kitchen blocks and master sanctuaries customized around Mysuru heritage materials."
    },
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      title: "Crafting The Homes of Tomorrow",
      sub: "Passive solar ventilation layout calculations blended with grand double-height glass atriums."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Autoplay hero slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const projectStages = [
    {
      step: "01",
      title: "Consultation",
      description: "A private 90-minute design briefing discussing your blueprints, site direction, lifestyle flow, and desired budget criteria.",
      visualAccent: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "02",
      title: "Site Visit & Scope",
      description: "Our principal engineers conduct exact laser measurement layouts, calculate solar wind trajectories, and evaluate light exposure angles.",
      visualAccent: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "03",
      title: "Concept Design",
      description: "Drafting of raw spatial layout zoning cards, preliminary texture swatches pairing, and perspective flow diagram arrays.",
      visualAccent: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "04",
      title: "3D Visualisation",
      description: "Compiling ultra-realistic rendering mockups with exact light reflection maps, shadow ranges, and wood grains alignments.",
      visualAccent: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "05",
      title: "Material Sourcing",
      description: "We escort you to major marble yards and teakwood yards to tag actual slabs designated specifically for your installation.",
      visualAccent: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "06",
      title: "Execution & Oversight",
      description: "Our in-house master craftsmen construct wardrobes, lay down flawless book-matched marbles, and install recessed luminaires.",
      visualAccent: "https://images.unsplash.com/photo-1429497495507-33594e979a43?auto=format&fit=crop&w=500&q=80"
    },
    {
      step: "07",
      title: "Final Handover",
      description: "Micro-inspection checks, mechanical warranty card delivery, visual layout staging, and the traditional key hand-back ritual.",
      visualAccent: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=500&q=80"
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;
    setContactSubmitting(true);
    setTimeout(() => {
      setContactSubmitting(false);
      setContactSuccess(true);
      // reset
      setContactName("");
      setContactPhone("");
      setContactEmail("");
      setContactMsg("");
    }, 1500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  const handleBrochureDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brochureEmail || !brochureName) return;
    
    // Simulate txt brochure download with luxurious content
    const content = `===========================================================
ATELIER ARCHITECTURE & INTERIOR DESIGN - EXCLUSIVE PORTFOLIO CATALOG
Vijay Nagar 3rd Stage, Mysuru, Karnataka
===========================================================

Warm greetings from Vikram Shenoy & Ananya Hegde.

This digital brochure details our premium turnkey delivery workflows 
and high-end project matrices.

OUR SPECIALTIES:
- Bespoke Villas & Estates Architecture
- German-Hardware Modular Kitchen Layouts
- Acoustic Fluted Teakwood Media Rooms
- SPA-Comfort Wetrooms & Quartz Vanities

Vijay Nagar Studio Contact: +91 90716 60004
Email: design@atelier-interior.com

Thank you for choosing high craftsmanship.`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Atelier-Mysuru-Luxury-Brochure.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setBrochureDownloaded(true);
  };

  // Carry forward calculation notes to AI briefing form
  const handleCarryForwardEstimator = (summary: string) => {
    setCarrierInquiryNotes(summary);
    // Scroll smoothly to AI Inquiry Form section
    const el = document.getElementById("ai-consultation-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Interactive Match Results
  const matchSelectionSummary = React.useMemo(() => {
    return {
      title: `The Atelier ${userMatchRoom.split(" ")[0]} Symphony`,
      desc: `A highly elegant layout aligning ${userMatchFloor} floor blocks with ${userMatchTimber} panel details. Illuminated exclusively by ${userMatchAccent} at twilight to project absolute spacious calm.`,
      materials: [userMatchFloor, userMatchTimber, userMatchAccent]
    };
  }, [userMatchRoom, userMatchFloor, userMatchTimber, userMatchAccent]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-[#F9F7F2] dark:bg-stone-900 text-stone-850 dark:text-stone-100 min-h-screen transition-colors duration-300 relative selection:bg-[#C5A059] selection:text-white">
        
        {/* Floating WhatsApp Action Button */}
        <a
          href="https://wa.me/919071660004?text=Hello%20Atelier,%20I%20would%20like%20to%20inquire%20about%20your%20luxury%20turnkey%20interiors."
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full z-40 shadow-2xl flex items-center justify-center transform hover:scale-105 transition-all group"
          id="whatsapp-floating-btn"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-40 group-hover:ml-2 transition-all duration-300 text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap">
            WhatsApp Atelier
          </span>
        </a>

        {/* Dynamic Consultation Booker popup overlay */}
        <AnimatePresence>
          {bookingOpen && (
            <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto" id="global-booking-modal-holder">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-2xl my-8"
              >
                <ConsultationBooker onClose={() => setBookingOpen(false)} />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Global sticky Header / Navigation */}
        <header className="sticky top-0 left-0 right-0 bg-white/80 dark:bg-stone-950/90 backdrop-blur-md border-b border-stone-200 dark:border-stone-850 z-40 transition-colors" id="main-site-header">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
            <a href="#" className="flex items-center gap-2.5 group" id="brand-logo-btn">
              <Compass className="w-7 h-7 text-[#C5A059] group-hover:rotate-45 transition-transform duration-500 stroke-[1.5]" />
              <div>
                <h1 className="font-serif text-lg tracking-wider font-medium text-stone-900 dark:text-stone-50">
                  ATELIER
                </h1>
                <p className="text-[8px] tracking-[0.3em] font-mono text-stone-400 group-hover:text-[#C5A059] transition-colors">
                  ARCHITECTURE & DESIGN
                </p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-[10px] uppercase font-mono tracking-widest text-stone-600 dark:text-stone-300" id="desktop-nav-menu">
              <a href="#about-section" className="hover:text-[#C5A059] transition-colors">About Us</a>
              <a href="#services-section" className="hover:text-[#C5A059] transition-colors">Services</a>
              <a href="#portfolio-section" className="hover:text-[#C5A059] transition-colors">Portfolio</a>
              <a href="#process-section" className="hover:text-[#C5A059] transition-colors">Process</a>
              <a href="#estimators-section" className="hover:text-[#C5A059] transition-colors">Estimator</a>
              <a href="#ai-consultation-section" className="hover:text-[#C5A059] transition-all text-[#C5A059] font-bold">AI Design</a>
              <a href="#blog-section" className="hover:text-[#C5A059] transition-colors">Trends</a>
              <a href="#contact-section" className="hover:text-[#C5A059] transition-colors">Contact</a>
            </nav>

            <div className="flex items-center gap-3">
              {/* Theme Toggle Button */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-stone-500 dark:text-stone-300 hover:text-[#C5A059] dark:hover:text-[#C5A059] transition-colors rounded-lg bg-stone-100 dark:bg-stone-900"
                id="theme-toggle-btn"
                aria-label="Toggle Dark/Light Mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setBookingOpen(true)}
                className="hidden md:inline-flex bg-[#C5A059] hover:bg-[#B3936B] text-white py-2.5 px-4 rounded-lg font-mono text-[9px] uppercase tracking-widest font-semibold transition-all duration-300"
                id="header-consult-btn"
              >
                Book consultation
              </button>

              {/* Mobile menu trigger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-stone-600 dark:text-stone-300 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-900"
                id="mobile-menu-trigger-btn"
                aria-label="Open Mobile Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile dropdown sliding drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden border-t border-stone-100 dark:border-stone-900 bg-white dark:bg-stone-950 font-mono text-[10px] tracking-widest uppercase text-stone-700 dark:text-stone-300"
                id="mobile-dropdown-holder"
              >
                <div className="p-4 space-y-4 flex flex-col items-center text-center">
                  <a href="#about-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">About Us</a>
                  <a href="#services-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Services</a>
                  <a href="#portfolio-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Portfolio</a>
                  <a href="#process-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Process</a>
                  <a href="#estimators-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Estimator</a>
                  <a href="#ai-consultation-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block text-[#C5A059] font-bold">AI Design</a>
                  <a href="#blog-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Trends</a>
                  <a href="#contact-section" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#C5A059] py-1 block">Contact</a>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setBookingOpen(true);
                    }}
                    className="w-full bg-[#C5A059] text-white py-3 rounded-lg"
                    id="mobile-consult-btn"
                  >
                    Book consultation
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Hero slideshow Section */}
        <section className="relative h-[90vh] md:h-[95vh] overflow-hidden" id="home-hero-slideshow">
          {heroSlides.map((slide, index) => {
            const isActive = currentSlide === index;
            return (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${isActive ? "opacity-100 z-10" : "opacity-0 z-0"}`}
                id={`hero-slide-${index}`}
              >
                {/* Background high-resolution cinematic design image */}
                <div className="absolute inset-x-0 inset-y-0 bg-stone-950/45 dark:bg-stone-950/65 z-10" />
                <img
                  src={slide.image}
                  alt="Luxurious interiors"
                  className={`w-full h-full object-cover transform scale-100 transition-transform duration-10000 ${isActive ? "scale-105" : "scale-100"}`}
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 z-20 flex items-center">
                  <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
                    <div className="max-w-3xl space-y-4">
                      <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3 }}
                        className="text-xs font-mono uppercase tracking-[0.2em] font-semibold text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/40 py-1.5 px-3 rounded-md inline-block backdrop-blur-xs"
                      >
                        Atelier Architecture • Premium Spaces
                      </motion.span>

                      <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5, duration: 0.7 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-50 font-extralight tracking-tight leading-none"
                      >
                        {slide.title}
                      </motion.h2>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.7 }}
                        className="text-sm md:text-base text-stone-250 font-light max-w-xl"
                      >
                        {slide.sub}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: 1 } : {}}
                        transition={{ delay: 0.9 }}
                        className="pt-6 flex flex-wrap gap-4"
                        id={`hero-btns-wrapper-${index}`}
                      >
                        <button
                          onClick={() => setBookingOpen(true)}
                          className="bg-[#C5A059] hover:bg-[#B3936B] text-white py-3 px-6 rounded-lg font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                          id={`hero-consult-btn-${index}`}
                        >
                          Book Free Consultation
                        </button>
                        <a
                          href="#portfolio-section"
                          className="bg-white/10 hover:bg-white/15 text-stone-100 border border-white/20 backdrop-blur-md py-3 px-6 rounded-lg font-mono text-xs uppercase tracking-wider font-medium transition-all"
                          id={`hero-portfolio-btn-${index}`}
                        >
                          View Portfolio
                        </a>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Faint indicator slide points */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-7 h-1 transition-all rounded-full ${currentSlide === idx ? "bg-[#C5A059] w-12" : "bg-white/30"}`}
                id={`slide-dot-${idx}`}
                aria-label={`Show slide ${idx+1}`}
              />
            ))}
          </div>
        </section>

        {/* Statistics highlights bar */}
        <section className="bg-white dark:bg-stone-950 border-y border-stone-200 dark:border-stone-850 py-10 transition-colors" id="high-stature-stats">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#C5A059] font-light">15+</p>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-mono mt-1">Years of Craft Expertise</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#C5A059] font-light">250+</p>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-mono mt-1">Premium Estates Completed</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#C5A059] font-light">100%</p>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-mono mt-1">Turnkey Oversight Guarantee</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-serif text-[#C5A059] font-light">45+</p>
              <p className="text-[10px] uppercase tracking-widest text-stone-500 font-mono mt-1">South-India Design Laurels</p>
            </div>
          </div>
        </section>

        {/* About Atelier us Section */}
        <section className="py-20 md:py-28" id="about-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Grid Side */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Who We Are</span>
                  <h3 className="text-3xl md:text-4xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">
                    Atelier Mysuru: Crafting Architecture as Living Art
                  </h3>
                </div>

                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                  Founded by Vikram Shenoy, Atelier is of the belief that architecture and curated spaces compose a personal screenplay of fine materials. Rooted in Vijay Nagar, Karnataka, we operate as a full-service collaborative studio delivering exquisite residentials, modular block kitchens, and bespoke corporate spaces.
                </p>

                <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                  Our core philosophy balances Italian warm minimalism—utilizing travertine, sand-blasted glass, and clean margins—with premium local details like hand-seasoned Indian rosewood, Sandalwood highlight joints, and golden ambient glows.
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-stone-150 dark:border-stone-850 pt-5 font-mono text-xs text-stone-700 dark:text-stone-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                    <span>Pure Royal Teak Selection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                    <span>German-Hardware Kitchens</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                    <span>Concealed Warm Luminescence</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                    <span>Exact laser size planning</span>
                  </div>
                </div>
              </div>

              {/* Right Images Collage Side */}
              <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-8 rounded-2xl overflow-hidden self-stretch relative aspect-4/5 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
                    alt="Warm wood interior"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="col-span-4 space-y-4">
                  <div className="rounded-xl overflow-hidden shadow-xl aspect-square bg-stone-100">
                    <img
                      src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80"
                      alt="Bedroom lighting details"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-xl p-5 text-center font-serif">
                    <Award className="w-6 h-6 text-[#C5A059] mx-auto mb-2" />
                    <p className="text-xl italic font-serif text-stone-900 dark:text-amber-50">"Timeless Spaces"</p>
                    <p className="font-mono text-[9px] text-[#C5A059] uppercase tracking-widest mt-1">Design Mantra</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Meet the Designers Area */}
            <div className="pt-20 border-t border-stone-200 dark:border-stone-850 mt-20" id="designers-showcase">
              <div className="text-center max-w-xl mx-auto mb-12">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">The Masters</span>
                <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-50 mt-1 font-light">Meet Our Creative Founders</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.name}
                    className="bg-white dark:bg-stone-950 p-6 rounded-2xl border border-stone-200 dark:border-stone-850 flex flex-col sm:flex-row gap-5 items-start shadow-sm hover:shadow-lg transition-all"
                    id={`designer-${member.name.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border border-stone-100 dark:border-stone-900 shrink-0 mx-auto sm:mx-0"
                    />
                    <div className="space-y-2 text-center sm:text-left">
                      <div className="border-b border-stone-100 dark:border-stone-900 pb-2">
                        <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100">{member.name}</h4>
                        <p className="text-[10px] uppercase font-mono tracking-wider text-[#C5A059]">{member.role}</p>
                      </div>
                      <p className="text-[11px] text-stone-550 dark:text-stone-400 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Premium services Section */}
        <section className="py-20 bg-stone-100/50 dark:bg-stone-950/40 transition-all border-y border-stone-200 dark:border-stone-850" id="services-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Our Services Portfolio</span>
              <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">Conceiving Exquisite Atmospheres</h3>
              <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
                We handle turnkey structural blueprints of architectural villas, bespoke bedroom retreats, space mapping, and custom millwork.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
              {SERVICES_DATA.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white dark:bg-stone-950 border border-stone-150 dark:border-stone-900 rounded-xl p-6 hover:border-[#C5A059] dark:hover:border-[#C5A059] group transition-all duration-300 relative overflow-hidden"
                  id={`service-card-${srv.id}`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-stone-100 dark:bg-stone-900 rounded-bl-full translate-x-8 -translate-y-8 group-hover:bg-[#C5A059]/10 transition-colors" />
                  
                  <div className="w-10 h-10 bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 text-[#C5A059] rounded-lg flex items-center justify-center mb-4 font-mono font-bold">
                    <Sparkle className="w-4 h-4" />
                  </div>

                  <h4 className="font-serif text-base text-stone-900 dark:text-stone-100 mb-2 group-hover:text-[#C5A059] transition-colors">
                    {srv.title}
                  </h4>
                  <p className="text-xs text-stone-550 dark:text-stone-400 leading-relaxed mb-4">
                    {srv.description}
                  </p>

                  <div className="space-y-1">
                    {srv.features.map((ft, idx) => (
                      <p key={idx} className="text-[10px] font-mono text-stone-400 dark:text-stone-550 flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#C5A059]" /> {ft}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio gallery section */}
        <section className="py-20 md:py-28" id="portfolio-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <PortfolioGallery />
          </div>
        </section>

        {/* Project Process Interactive Timeline */}
        <section className="py-20 bg-[#F9F7F2] dark:bg-stone-950/60 border-y border-stone-200 dark:border-stone-850" id="process-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Our Execution Formula</span>
              <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">Interactive Project Process</h3>
              <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
                Detailed progress stages from preliminary structural laser surveys to final visual layouts staging. Click any step below to explore.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Timeline selection list */}
              <div className="lg:col-span-5 space-y-3 font-mono" id="timeline-buttons-set">
                {projectStages.map((stage, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full p-3 md:p-4 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isActive
                          ? "border-[#C5A059] bg-white dark:bg-stone-900 text-stone-950 dark:text-[#C5A059] shadow-md font-bold"
                          : "border-transparent text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
                      }`}
                      id={`timeline-step-btn-${idx}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`text-[10px] py-0.5 px-2 rounded-md font-bold font-mono ${
                          isActive ? "bg-[#C5A059] text-white" : "bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
                        }`}>
                          {stage.step}
                        </span>
                        <span className="text-xs uppercase tracking-widest">{stage.title}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? "rotate-90 text-[#C5A059]" : "text-stone-400"}`} />
                    </button>
                  );
                })}
              </div>

              {/* Step Detail display panel */}
              <div className="lg:col-span-7" id="timeline-display-card">
                <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 rounded-2xl overflow-hidden shadow-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#C5A059] bg-amber-500/5 dark:bg-amber-500/10 py-1 px-2.5 rounded font-bold">
                      Stage {projectStages[activeStep].step}
                    </span>
                    <h4 className="text-2xl font-serif text-stone-900 dark:text-stone-550 font-light mt-2">
                      {projectStages[activeStep].title}
                    </h4>
                    <p className="text-xs md:text-sm text-stone-600 dark:text-stone-450 leading-relaxed font-light">
                      {projectStages[activeStep].description}
                    </p>
                    <div className="pt-2 font-mono text-[9px] text-stone-400 flex items-center gap-1">
                      <span>Strict turnkey tracking</span>
                      <ChevronRight className="w-3 h-3 text-[#C5A059]" />
                      <span>Mysuru city execution indexes</span>
                    </div>
                  </div>

                  <div className="aspect-video sm:aspect-square w-full rounded-xl overflow-hidden bg-stone-100 border border-stone-200 dark:border-stone-800 relative shadow">
                    <img
                      src={projectStages[activeStep].visualAccent}
                      alt={projectStages[activeStep].title}
                      className="w-full h-full object-cover transition-opacity duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Materials swatches Section (swatch showcase) */}
        <section className="py-20 md:py-28" id="materials-library-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <MaterialSelector />
          </div>
        </section>

        {/* Featured Custom Section: Design Inspiration Mixer */}
        <section className="py-20 bg-stone-100/50 dark:bg-stone-950/40 border-y border-stone-200 dark:border-stone-850" id="inspiration-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Interactive Inspiration</span>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-900 dark:text-stone-100 font-light mt-1">Design Style Symphony Matcher</h3>
              <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
                Choose your space variables below to observe how different timbers, stone slabs and accent lights coordinates compose standard luxury.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-center">
              {/* Mixer Choices */}
              <div className="lg:col-span-6 space-y-4 font-mono text-xs text-stone-700 dark:text-stone-300" id="style-mixer-parameters">
                <div>
                  <span className="text-[10px] uppercase text-stone-450 block mb-2">01. Space Target</span>
                  <div className="flex flex-wrap gap-1.5" id="mix-space-chips">
                    {["Living Room", "Master Suite", "Culinary Kitchen"].map((r) => (
                      <button
                        key={r}
                        onClick={() => setUserMatchRoom(r)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] transition-colors ${
                          userMatchRoom === r ? "border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] font-bold" : "border-stone-250 dark:border-stone-800 hover:border-stone-300"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-stone-450 block mb-2">02. Floor Slab Profile</span>
                  <div className="flex flex-wrap gap-1.5" id="mix-floor-chips">
                    {["Diana Italian Beige Marble", "White Volakas Marble", "Turnkey Smoked Teak Parquet"].map((f) => (
                      <button
                        key={f}
                        onClick={() => setUserMatchFloor(f)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] transition-colors ${
                          userMatchFloor === f ? "border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] font-bold" : "border-stone-250 dark:border-stone-800 hover:border-stone-300"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-stone-450 block mb-2">03. Timber Wall Cladding</span>
                  <div className="flex flex-wrap gap-1.5" id="mix-timber-chips">
                    {["Seasoned Golden Teakwood", "Deep Indian Rosewood", "Bleached American Ash"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setUserMatchTimber(t)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] transition-colors ${
                          userMatchTimber === t ? "border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] font-bold" : "border-stone-250 dark:border-stone-800 hover:border-stone-300"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase text-stone-450 block mb-2">04. Accent Illumination Vector</span>
                  <div className="flex flex-wrap gap-1.5" id="mix-accent-chips">
                    {["Warm Dimmed LED Bays", "Direct Architectural downlights", "Linear Brass Pendants"].map((a) => (
                      <button
                        key={a}
                        onClick={() => setUserMatchAccent(a)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] transition-colors ${
                          userMatchAccent === a ? "border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059] font-bold" : "border-stone-250 dark:border-stone-800 hover:border-stone-300"
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mixer Output visual */}
              <div className="lg:col-span-6" id="style-mixer-display-card">
                <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 p-6 md:p-8 rounded-2xl shadow-xl space-y-4">
                  <div className="flex items-center gap-2 text-xs uppercase font-mono text-[#C5A059]">
                    <Sparkle className="w-4 h-4 fill-[#C5A059]" />
                    <span>Harmony Formula Configured</span>
                  </div>

                  <h4 className="text-xl font-serif text-stone-900 dark:text-stone-100 font-light">
                    {matchSelectionSummary.title}
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                    {matchSelectionSummary.desc}
                  </p>

                  <div className="border-t border-stone-150 dark:border-stone-800 pt-4 mt-2">
                    <span className="text-[9px] font-mono uppercase text-stone-400 block mb-2">Harmonized Palette Ingredients</span>
                    <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono text-stone-700 dark:text-stone-300">
                      {matchSelectionSummary.materials.map((m, i) => (
                        <div key={i} className="bg-stone-50 dark:bg-stone-950 py-2.5 px-1.5 rounded border border-stone-100 dark:border-stone-900 break-words line-clamp-2 leading-tight">
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-2 flex justify-between items-center text-[10px] font-mono text-stone-400">
                    <span>Atelier Mysuru Curated Swatch</span>
                    <button
                      onClick={() => {
                        // Prefill notes with Style Match details and scroll to form
                        handleCarryForwardEstimator(`Client Symphony Match preferences: Custom ${userMatchRoom}, using ${userMatchFloor}, combined with ${userMatchTimber} panel logs, and lit by ${userMatchAccent}.`);
                      }}
                      className="text-[#C5A059] hover:underline font-bold uppercase transition-all"
                      id="match-carry-btn"
                    >
                      DRAFT AI BRIEF WITH THIS MIX <ArrowRight className="w-3 h-3 inline ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Estimation Tools workspace Section */}
        <section className="py-20 md:py-28" id="estimators-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-16">
            <CostEstimator onInitiateInquiry={handleCarryForwardEstimator} />
          </div>
        </section>

        {/* AI Consultation Brief drafting Section */}
        <section className="py-20 bg-stone-100/50 dark:bg-stone-950/40 border-y border-stone-200 dark:border-stone-850" id="ai-consultation-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Smart Design Drafts</span>
              <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">AI Room Design Inquiry Form</h3>
              <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
                Collaborate with our artificial designer model. Write notes and constraints below to draft a complete luxury brief instantly.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <AIInquiryForm initialNotes={carrierInquiryNotes} />
            </div>
          </div>
        </section>

        {/* Testimonials stack Section */}
        <section className="py-20 md:py-28" id="testimonials-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Client Chronicles</span>
              <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">Polished Reviews From fine Homes</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-card-deck">
              {TESTIMONIALS_DATA.map((t) => (
                <div
                  key={t.id}
                  className="bg-white dark:bg-stone-950 p-6 rounded-2xl border border-stone-200 dark:border-stone-850 flex flex-col justify-between shadow-xs hover:shadow-lg transition-all text-left"
                  id={`testimonial-${t.id}`}
                >
                  <div className="space-y-4">
                    <div className="flex gap-1.5 text-amber-500" id={`stars-group-${t.id}`}>
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ))}
                      <span className="text-[10px] font-mono text-stone-400 dark:text-stone-550 ml-1 mt-0.5">5.0 Rating</span>
                    </div>

                    <p className="text-xs md:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-light italic">
                      "{t.text}"
                    </p>
                  </div>

                  <div className="border-t border-stone-100 dark:border-stone-900 pt-4 mt-6 flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-stone-100 dark:border-stone-900"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-stone-800 dark:text-stone-250">{t.name}</h4>
                      <p className="text-[9px] font-mono text-[#C5A059] mt-0.5 truncate">{t.projectType} • {t.location.split(",")[0]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog trends Section */}
        <section className="py-20 bg-[#F9F7F2] dark:bg-stone-950/60 border-y border-stone-200 dark:border-stone-850" id="blog-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Atelier Journal</span>
              <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">Interior Trends & Guides</h3>
              <p className="text-xs text-stone-550 dark:text-stone-400 mt-2">
                Stay updated on contemporary styling paradigms, modular layout blueprints, and heritage restoration advice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-5" id="blog-posts-grid">
              {BLOG_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
                  id={`blog-card-${post.id}`}
                >
                  <div className="relative aspect-video overflow-hidden bg-stone-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center text-[9px] uppercase font-mono text-stone-400">
                      <span>{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h4 className="text-base font-serif text-stone-900 dark:text-stone-200 leading-snug group-hover:text-[#C5A059] transition-colors line-clamp-2">
                      {post.title}
                    </h4>

                    <p className="text-xs text-stone-550 dark:text-stone-400 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <button
                      onClick={() => setActiveBlog(post)}
                      className="text-xs font-mono font-bold uppercase text-[#C5A059] hover:text-[#B3936B] transition-colors flex items-center gap-1 cursor-pointer"
                      id={`read-blog-btn-${post.id}`}
                    >
                      Read full article <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full Blog Article Modal */}
        <AnimatePresence>
          {activeBlog && (
            <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center z-50 p-4" id="blog-modal-overlay">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-stone-950 p-6 md:p-8 rounded-2xl border border-stone-250 dark:border-stone-850 max-w-2xl w-full max-h-[85vh] overflow-y-auto custom-scrollbar relative mx-auto my-auto"
                id="blog-modal-container"
              >
                <button
                  onClick={() => setActiveBlog(null)}
                  className="absolute top-4 right-4 p-2 bg-stone-100 dark:bg-stone-900 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 rounded-full transition-colors z-10"
                  id="close-blog-modal-btn"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-4">
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-stone-100">
                    <img
                      src={activeBlog.image}
                      alt={activeBlog.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px] uppercase font-mono text-stone-400">
                    <span>{activeBlog.category}</span>
                    <span>{activeBlog.date} • {activeBlog.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-serif text-stone-900 dark:text-stone-50 font-semibold leading-tight">
                    {activeBlog.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeBlog.tags.map((tag) => (
                      <span key={tag} className="text-[9px] uppercase font-mono tracking-wider text-[#C5A059] bg-amber-500/5 dark:bg-amber-500/10 py-0.5 px-2 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-stone-150 dark:border-stone-900 pt-4 mt-2">
                    <p className="text-xs md:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line font-light">
                      {activeBlog.content}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-stone-100 dark:border-stone-900 text-center font-mono text-[10px] text-stone-450">
                  <span>© 25-26 ATELIER STUDIO COLUMN</span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Instagram Feed Area */}
        <section className="py-12 bg-white dark:bg-stone-950/20" id="instagram-showcase">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8 text-center space-y-8">
            <div className="flex items-center justify-center gap-1.5 font-mono text-xs text-[#C5A059] uppercase tracking-widest">
              <Instagram className="w-4 h-4" /> <span>@Atelier_Interior_Mysuru</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
                "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80"
              ].map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 group shadow-xs">
                  <img src={img} alt="Corner capture" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-stone-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                    <Instagram className="w-5 h-5 text-[#ECEADC]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us Section with dual columns (Maps integration + Brochure form + consultation form) */}
        <section className="py-20 bg-stone-100/30 dark:bg-stone-950/50 border-t border-stone-200 dark:border-stone-850" id="contact-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Side: Detail Addresses & Google Maps Simulated Frame */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block">Connect with Atelier</span>
                  <h3 className="text-3xl font-serif text-stone-900 dark:text-stone-50 font-light mt-1">Our Vijay Nagar Gallery</h3>
                  <p className="text-xs text-stone-550 dark:text-stone-400 mt-2 leading-relaxed">
                    Walk down our sourcing exhibits, experience the solid Rosewood sliding portals, and select your stone veins live.
                  </p>
                </div>

                <div className="space-y-4 text-xs font-mono text-stone-700 dark:text-stone-350">
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white uppercase">Atelier Sourcing Studio Address</p>
                      <p className="text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                        Vijay Nagar 3rd Stage, Near Water Tank Corridor, Mysuru, Karnataka, India - 570017
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Phone className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white uppercase">Consulting Hotlines & Chats</p>
                      <p className="text-[#C5A059] mt-1 font-bold">+91 90716 60004</p>
                      <p className="text-stone-400 dark:text-stone-500 mt-0.5">Response Hours: 10:00 AM — 8:00 PM</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Mail className="w-5 h-5 text-[#C5A059] shrink-0" />
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white uppercase">Inquiry Inbox</p>
                      <p className="text-stone-500 dark:text-stone-400 mt-1">design@atelier-interior.com</p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Simulated Layout */}
                <div className="rounded-xl overflow-hidden border border-stone-250 dark:border-stone-800 bg-stone-100 dark:bg-stone-950 shadow-md relative group" id="simulated-google-maps">
                  {/* Styled minimalist architectural mockup of Mysuru town coordinates */}
                  <div className="h-60 w-full bg-stone-200 dark:bg-stone-900 relative flex flex-col justify-between p-5 overflow-hidden">
                    {/* Background abstract maps lines vector mockup */}
                    <div className="absolute inset-0 opacity-15 dark:opacity-5 pointer-events-none">
                      <div className="absolute top-1/4 left-0 w-full h-0.5 bg-stone-900" />
                      <div className="absolute top-2/3 left-0 w-full h-1 bg-stone-900" />
                      <div className="absolute top-0 left-1/3 w-0.5 h-full bg-stone-900" />
                      <div className="absolute top-0 left-2/3 w-1.5 h-full bg-stone-900" />
                      <div className="absolute top-1/2 left-1/2 w-48 h-48 border-4 border-stone-900 rounded-full -translate-x-24 -translate-y-24" />
                    </div>

                    <div className="flex justify-between items-start z-10">
                      <div className="bg-white dark:bg-stone-950 p-2 text-[9px] rounded shadow-xs font-mono font-bold tracking-tight">
                        <p className="text-[#C5A059]">VIJAY NAGAR 3RD STAGE</p>
                        <p className="text-stone-400">MYSURU, KARNATAKA</p>
                      </div>
                      <span className="text-[8px] uppercase tracking-wider bg-emerald-500/10 text-emerald-500 py-0.5 px-2 rounded-full font-mono font-medium">● Atelier open</span>
                    </div>

                    <div className="flex justify-center items-center z-10 flex-col gap-1">
                      <div className="w-10 h-10 rounded-full bg-stone-900 border-2 border-white flex items-center justify-center shadow-lg relative shrink-0">
                        <Compass className="w-5 h-5 text-[#C5A059] stroke-[1.5] animate-spin-slow" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
                      </div>
                      <p className="bg-stone-900 text-white text-[9px] font-mono tracking-widest uppercase font-bold py-1 px-3.5 rounded shadow">
                        Atelier Studio Portal
                      </p>
                    </div>

                    <div className="text-right z-10 leading-none">
                      <span className="text-[9px] text-stone-450 uppercase font-mono tracking-widest block mb-0.5">Vijay Nagar Water Tank Row</span>
                      <a
                        href="https://maps.google.com/?q=Vijay+Nagar+3rd+Stage+Mysore+Karnataka"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] text-[#C5A059] underline decoration-dashed font-mono font-bold"
                        id="open-gmaps-link"
                      >
                        Open In Google Maps
                      </a>
                    </div>
                  </div>
                </div>

                {/* Simulated Download Brochure Panel */}
                <div className="bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 rounded-xl p-5 shadow-xs" id="download-brochure-panel">
                  <div className="flex items-center gap-2 mb-3">
                    <Download className="w-4 h-4 text-[#C5A059]" />
                    <h4 className="text-sm font-serif font-semibold text-stone-800 dark:text-stone-200">Download Design Brochure File</h4>
                  </div>
                  <p className="text-[10px] text-stone-600 dark:text-stone-400 font-mono mb-4">
                    Get are raw timber profiles index catalog and project budgets checklist instantly in your local folder.
                  </p>

                  {brochureDownloaded ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded p-3 text-center text-emerald-500 text-[10px] font-mono">
                      🎉 Catalog Brochure saved to downloads folder successfully!
                    </div>
                  ) : (
                    <form onSubmit={handleBrochureDownload} className="space-y-2.5" id="brochure-form">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          value={brochureName}
                          onChange={(e) => setBrochureName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full px-2.5 py-1.5 text-[10px] rounded border border-stone-200 dark:border-stone-800 bg-transparent text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                        />
                        <input
                          type="email"
                          required
                          value={brochureEmail}
                          onChange={(e) => setBrochureEmail(e.target.value)}
                          placeholder="your.email@gmail.com"
                          className="w-full px-2.5 py-1.5 text-[10px] rounded border border-stone-200 dark:border-stone-800 bg-transparent text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#C5A059] font-mono text-[9px] uppercase tracking-wider text-white py-2 rounded font-bold hover:bg-[#B3936B] transition-colors"
                        id="brochure-download-submit-btn"
                      >
                        Procure Catalog Portfolio Brochure
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Side: Standard Luxury General Consultation Form */}
              <div className="lg:col-span-7 bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-850 p-6 md:p-8 rounded-2xl shadow-xl space-y-6" id="general-inquiry-box">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-mono font-medium block block">Project Inquiry Form</span>
                  <h3 className="text-2xl font-serif text-stone-900 dark:text-stone-100 font-light mt-1">
                    Describe Your Spatial Dreams
                  </h3>
                </div>

                <AnimatePresence mode="wait">
                  {contactSuccess ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl p-6 text-center"
                      id="contact-submission-success-wrapper"
                    >
                      <CheckCircle className="w-12 h-12 mx-auto mb-4" />
                      <h4 className="text-base font-serif font-bold text-stone-900 dark:text-white">Message Synced Successfully</h4>
                      <p className="text-xs mt-2 max-w-sm mx-auto font-mono text-stone-550 dark:text-stone-400">
                        Thank you. We have saved your spatial parameters. Ananya Hegde's design team will prepare preliminary sketch files and telephone you within 12 business hours.
                      </p>
                      <button
                        onClick={() => setContactSuccess(false)}
                        className="mt-6 border border-stone-200 dark:border-stone-800 px-4 py-2 font-mono text-[10px] rounded uppercase hover:text-[#C5A059] transition-colors font-bold"
                        id="new-inquiry-btn"
                      >
                        Submit another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4" id="project-inquiry-form">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mb-2" htmlFor="inquiry-client-name">
                            Your Name (Required)
                          </label>
                          <input
                            type="text"
                            required
                            id="inquiry-client-name"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mb-2" htmlFor="inquiry-client-phone">
                            Phone Number (Required)
                          </label>
                          <input
                            type="tel"
                            required
                            id="inquiry-client-phone"
                            value={contactPhone}
                            onChange={(e) => setContactPhone(e.target.value)}
                            placeholder="+91 90000 00000"
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mb-2" htmlFor="inquiry-client-email">
                            Email address
                          </label>
                          <input
                            type="email"
                            id="inquiry-client-email"
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            placeholder="you@domain.com"
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mb-2" htmlFor="inquiry-space-type">
                            Space Category Focus
                          </label>
                          <select
                            id="inquiry-space-type"
                            value={contactType}
                            onChange={(e) => setContactType(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                          >
                            <option value="Villas">Villas & Independent Houses</option>
                            <option value="Apartments">Apartments & Duplex Penthouse</option>
                            <option value="Modular Kitchen Block">Modular Kitchen Block</option>
                            <option value="Bedroom Retreats">Bedroom Retreats</option>
                            <option value="Commercial Space">Creative Workspace & Office</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mb-2" htmlFor="inquiry-text-msg">
                          Outline your architectural aspirations / scale dimensions
                        </label>
                        <textarea
                          id="inquiry-text-msg"
                          rows={4}
                          value={contactMsg}
                          onChange={(e) => setContactMsg(e.target.value)}
                          placeholder="Describe details: number of rooms, desired timelines, material wood constraints, etc."
                          className="w-full px-4 py-3 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 text-xs text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-[#C5A059] resize-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={contactSubmitting}
                          className="w-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950 py-3.5 px-6 rounded-lg font-mono tracking-widest text-[10px] uppercase font-semibold hover:bg-[#C5A059] hover:text-white dark:hover:bg-[#C5A059] dark:hover:text-white transition-all duration-300"
                          id="submit-inquiry-btn"
                        >
                          {contactSubmitting ? "Sychronizing Boards..." : "Transmit Design Inquiry Board"}
                        </button>
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>

        {/* Global Footer */}
        <footer className="bg-stone-950 text-[#ECEADC] border-t border-stone-900 pt-16 pb-8" id="footer-section">
          <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-stone-900">
              
              {/* Atelier Brand column */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Compass className="w-6 h-6 text-[#C5A059] stroke-[1.5]" />
                  <h4 className="font-serif text-lg tracking-wider font-light">ATELIER ARCHITECTURE</h4>
                </div>
                <p className="text-xs text-stone-450 leading-relaxed max-w-sm">
                  Handcrafting bespoke interior layouts, architecture consultations, and responsive room solutions in Mysuru, JP Nagar, Gokulam and Vijay Nagar. Dedicated to structural symmetry and material nobility since 2011.
                </p>

                <div className="flex items-center gap-2.5 text-stone-500">
                  <a href="#" className="hover:text-white transition-colors" aria-label="Facebook"><Landmark className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition-colors" aria-label="Compass"><Compass className="w-4 h-4" /></a>
                </div>
              </div>

              {/* quick Services column */}
              <div className="lg:col-span-3 space-y-4 text-xs font-mono">
                <h5 className="text-[#C5A059] font-semibold tracking-widest uppercase">Quick Operations</h5>
                <ul className="space-y-2 text-stone-400">
                  <li><a href="#about-section" className="hover:text-[#ECEADC] transition-colors">Creative founders</a></li>
                  <li><a href="#services-section" className="hover:text-[#ECEADC] transition-colors">Residential Interiors</a></li>
                  <li><a href="#services-section" className="hover:text-[#ECEADC] transition-colors">German Modular Kitchens</a></li>
                  <li><a href="#portfolio-section" className="hover:text-[#ECEADC] transition-colors">Portfolio Showcase</a></li>
                  <li><a href="#estimators-section" className="hover:text-[#ECEADC] transition-all text-[#C5A059]">Live Price Calculator</a></li>
                </ul>
              </div>

              {/* Newsletter subscription form */}
              <div className="lg:col-span-4 space-y-4 text-xs">
                <h5 className="text-[#C5A059] font-semibold tracking-widest uppercase font-mono">Design Chronicles newsletter</h5>
                <p className="text-stone-450 text-xs leading-relaxed">
                  Join our exclusive circle of homeowners, architects, and designers to receive seasonal catalogues in Mysore.
                </p>

                {newsletterSubscribed ? (
                  <div className="bg-stone-900 border border-[#C5A059]/20 rounded p-2 text-center text-[#C5A059] text-[10px] font-mono">
                    ✓ Welcome. You are on the priority list.
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex gap-2" id="newsletter-form">
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 bg-stone-900 px-3 py-2 text-xs rounded border border-stone-800 text-[#ECEADC] placeholder-stone-600 focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                    />
                    <button
                      type="submit"
                      className="bg-[#C5A059] hover:bg-[#B3936B] text-stone-950 font-mono py-2 px-3.5 rounded text-[10px] uppercase font-bold tracking-wider transition-colors"
                      id="newsletter-submit-btn"
                    >
                      Joined
                    </button>
                  </form>
                )}
              </div>

            </div>

            {/* Copyright and SEO links footer */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-stone-500">
              <p>© 2026 Atelier Architecture & Interior Design, Mysuru. Handcrafted precision.</p>
              
              <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center max-w-lg text-center leading-relaxed">
                <span>Tag Indices:</span>
                <span className="text-stone-600">Interior Designer in Mysuru</span>
                <span className="text-stone-600">Architecture Firm Mysore</span>
                <span className="text-stone-600">Modular Kitchen Design</span>
                <span className="text-stone-600">Luxury Interior Design Mysore</span>
                <span className="text-stone-600">Turnkey Interiors Mysuru</span>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
