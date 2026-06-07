import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Bell, Dumbbell, Award, CreditCard, User, Flame } from "lucide-react";
import { MemberProfile } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: MemberProfile;
}

export default function Header({ activeTab, setActiveTab, profile }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [sliderStyle, setSliderStyle] = useState<React.CSSProperties>({ opacity: 0, left: 0, width: 0 });

  const navItems = [
    { id: "home", label: "Home" },
    { id: "workouts", label: "Workouts" },
    { id: "atmosphere", label: "Atmosphere" },
    { id: "pass", label: "Pass" },
    { id: "profile", label: "Profile" }
  ];

  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height > 0) {
        setScrollPercent((window.scrollY / height) * 100);
      } else {
        setScrollPercent(0);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const index = hoveredIndex !== null 
      ? hoveredIndex 
      : navItems.findIndex((item) => item.id === activeTab);
    
    if (index !== -1 && itemRefs.current[index]) {
      const activeEl = itemRefs.current[index];
      if (activeEl) {
        setSliderStyle({
          opacity: 1,
          left: activeEl.offsetLeft,
          width: activeEl.clientWidth,
          transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        });
      }
    } else {
      setSliderStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [hoveredIndex, activeTab]);

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-300 navbar ${
      scrolled 
        ? "scrolled h-16 bg-[#000000]/75 backdrop-blur-md border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]" 
        : "h-20 bg-transparent border-transparent border-b border-transparent"
    }`}>
      {/* 2c. Thin absolute top progress indicator bar */}
      <div 
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-brand-pink via-brand-yellow to-brand-green z-50 transition-all duration-75"
        style={{ width: `${scrollPercent}%` }}
      />

      <div className="flex justify-between items-center px-4 md:px-8 h-full max-w-7xl mx-auto relative">
        {/* Leading User Avatar with active profile indicators */}
        <div 
          onClick={() => handleNavClick("profile")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-neutral-800 overflow-hidden border border-brand-yellow/30 group-hover:border-brand-yellow transition-all duration-300 shadow-[0_0_10px_rgba(255,220,24,0.1)]">
            <img 
              referrerPolicy="no-referrer"
              src={profile.avatar} 
              alt="Profile Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="hidden sm:inline-block font-sans text-xs font-medium text-neutral-300 group-hover:text-white transition-colors">
            {profile.elitePlan ? "Elite Member" : "PRO Member"}
          </span>
        </div>

        {/* Brand Headline using display styling */}
        <h1 
          onClick={() => handleNavClick("home")}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-white tracking-widest cursor-pointer select-none hover:scale-95 transition-transform"
        >
          CULT.FIT
        </h1>

        {/* Web Navigation Menu with sliding highlight underline indicator */}
        <nav className="hidden md:flex items-center gap-8 relative py-1">
          <div 
            className="absolute bottom-[-2px] h-[2px] bg-brand-yellow rounded-full pointer-events-none transition-all duration-300"
            style={sliderStyle}
          />
          {navItems.map((item, index) => (
            <button
              key={item.id}
              ref={(el) => { itemRefs.current[index] = el; }}
              onClick={() => handleNavClick(item.id)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`font-condensed text-sm font-semibold tracking-wider uppercase transition-colors py-1 nav-link cursor-pointer relative z-10 ${
                activeTab === item.id 
                  ? "text-brand-yellow font-bold" 
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Trailing Icon Actions / Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button 
            className="text-neutral-400 hover:text-white transition-colors relative p-1"
            onClick={() => alert("No new notifications at the moment! Maintain your fitness streak.")}
            title="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-brand-pink rounded-full animate-pulse" />
          </button>
          
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-1 hover:text-brand-yellow transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`md:hidden fixed inset-x-0 top-16 bg-[#000000]/95 backdrop-blur-2xl border-b border-white/5 flex flex-col p-6 space-y-4 z-40 mobile-menu ${
        menuOpen ? "open" : ""
      }`}>
        <div className="flex items-center gap-3 pb-4 border-b border-white/5">
          <div className="w-10 h-10 rounded-full bg-neutral-800 overflow-hidden border border-brand-yellow/30">
            <img 
              referrerPolicy="no-referrer"
              src={profile.avatar} 
              alt="Alex Rivers" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-sans text-sm font-bold text-white">{profile.name}</p>
            <p className="font-sans text-xs text-neutral-400">{profile.studio}</p>
          </div>
        </div>
        <div className="flex flex-col space-y-3 pt-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex items-center justify-between font-condensed text-lg font-bold tracking-widest uppercase transition-colors py-2 px-3 rounded-lg ${
                activeTab === item.id 
                  ? "text-[#000000] bg-brand-yellow" 
                  : "text-white hover:bg-white/5"
              }`}
            >
              <span>{item.label}</span>
              {item.id === "workouts" && <Dumbbell size={16} />}
              {item.id === "atmosphere" && <Flame size={16} />}
              {item.id === "pass" && <CreditCard size={16} />}
              {item.id === "profile" && <User size={16} />}
            </button>
          ))}
        </div>
        <div className="pt-4 flex justify-between items-center text-xs text-neutral-500 font-sans">
          <span>🔥 Streak: 12 days</span>
          <span>📍 LA Center</span>
        </div>
      </div>
    </header>
  );
}
