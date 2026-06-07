import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Star, Calendar } from "lucide-react";

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  duration?: number;
}

function AnimatedCounter({ target, suffix, duration = 1800 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true);
      }
    }, { threshold: 0.1 });

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOutCubic * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, target, duration]);

  return <span ref={ref}>{count.toLocaleString("en-US")}{suffix}</span>;
}

interface HomeTabProps {
  onExploreWorkouts: () => void;
  onExplorePass: () => void;
  onExploreProfile: () => void;
}

export default function HomeTab({ onExploreWorkouts, onExplorePass, onExploreProfile }: HomeTabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Parallax tracking for ambient glows and backdrop images
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.matchMedia("(max-width: 768px)").matches) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      setCoords({ x: dx, y: dy });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll hero fading & exit scaling tracker
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const limit = 550;
      const progress = Math.min(scrolled / limit, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click ripple generator callback
  const handleJoinClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev, { id: Date.now(), x, y }]);
    
    setTimeout(() => {
      alert("Booking confirmed! Navigate to your Profile page to view Alex's active reservations.");
    }, 150);
  };

  // Clean old ripples to avoid memory build up
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <div ref={containerRef} className="relative overflow-hidden select-none bg-black">
      
      {/* 2a. Elegant Parallax Ambient Energy Glow Background Elements */}
      <div 
        className="energy-glow bg-brand-yellow w-[400px] h-[400px] top-[10%] left-[-150px] glow-yellow opacity-[0.16]"
        style={{ transform: `translate(${coords.x * 16}px, ${coords.y * 16}px)` }}
      />
      <div 
        className="energy-glow bg-brand-pink w-[350px] h-[350px] top-[40%] right-[-140px] glow-pink opacity-[0.12]"
        style={{ transform: `translate(${coords.x * 10}px, ${coords.y * 10}px)` }}
      />
      <div 
        className="energy-glow bg-brand-blue w-[300px] h-[300px] bottom-[15%] left-[20%] glow-blue opacity-[0.12]"
        style={{ transform: `translate(${coords.x * 20}px, ${coords.y * 20}px)` }}
      />
      
      {/* 2. HERO SECTION */}
      <section className="relative min-h-[500px] sm:min-h-[600px] md:min-h-[700px] flex flex-col justify-end px-4 md:px-8 pb-12 sm:pb-16 pt-24 sm:pt-32 overflow-hidden">
        
        {/* Parallax-controlled background image container - 2% to 4% offset scale limit applied */}
        <div 
          className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden"
        >
          <div 
            className="absolute w-full h-full transition-transform duration-200 ease-out"
            style={{ 
              transform: `scale(1.15) translate(${coords.x * 2}%, ${coords.y * 2}%)`,
              top: '0',
              left: '0'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#000000]/10 via-[#000000]/60 to-[#000000] z-10" />
            <img 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmzsnK9esh9TE8wPTE8SApMe_jniex5aYhCq-gPgH3z3bg4ko0z2Ba0coD3xajK1VWaUDINU0-sVfTiEz5GOCj7orgWhVZLYDkWDfhM9J98pglYzSDFwQXpPz9Q26jkfp5X9UTKdpG7HBgguHWjcWVJauTOcQqeXCxN7aPAQnDwdny_vaxkscvNQkKvoxCO5jkvir4XwW0udqkUZjiNvmmZ8D9DVqiYISbmfZOn3RzXzZ6TSEYmscHH0KZc0rgU8fQJxV2rBwoCjsv"
              alt="Hero Background Athlete" 
              className="w-full h-full object-cover object-[center_30%] sm:object-[center_20%] opacity-80"
            />
          </div>
        </div>

        {/* 2e. Hero content scroll-triggered fading container */}
        <div 
          className="relative z-20 w-full max-w-7xl mx-auto flex flex-col gap-6"
          style={{
            opacity: 1 - scrollProgress * 0.8,
            transform: `translateY(${scrollProgress * 40}px)`
          }}
        >
          {/* Headline contents */}
          <div className="max-w-3xl">
            
            {/* 2c & 2b. Headline lines + shimmer text effect with premium staggered word reveals */}
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl uppercase leading-[0.9] tracking-tight text-white select-none">
              <span className="block overflow-hidden mb-1 py-1">
                <span className="inline-block reveal-word" style={{ animationDelay: "0.15s" }}>FOR</span>{" "}
                <span className="inline-block reveal-word" style={{ animationDelay: "0.30s" }}>THE</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="inline-block reveal-word hero-headline font-bold" style={{ animationDelay: "0.45s" }}>KINETIC</span>{" "}
                <span className="inline-block reveal-word hero-headline font-bold" style={{ animationDelay: "0.60s" }}>YOU</span>
              </span>
            </h2>
            
            {/* 2b. Sub-copy staggered paragraph */}
            <p className="hero-copy font-sans text-neutral-400 text-xs sm:text-sm md:text-base mt-3 sm:mt-4 max-w-lg leading-relaxed animate-fade-in" style={{ animationDelay: "0.75s" }}>
              Transform your routing into highly efficient dynamic circuits. Experience premium high-intensity design, premium acoustics, and expert coach tracking.
            </p>
          </div>

          {/* Interactive Next Session card - nested with btn interactive motion triggers */}
          <div className="hero-ctas glass-card p-4 sm:p-5 mt-3 sm:mt-4 max-w-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 group/card border-brand-yellow/10 hover:border-brand-yellow/30 relative">
            <div>
              <p className="font-condensed text-xs font-bold text-brand-yellow uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Calendar size={12} className="text-brand-yellow animate-pulse" />
                <span>Next Scheduled Event</span>
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-neutral-100 tracking-wide uppercase">HIIT XTREME</h3>
              <p className="font-sans text-[10px] sm:text-xs text-neutral-400">Today, 6:30 PM • Studio Hub 2 • Trainer Dave</p>
            </div>
            
            <button 
              onClick={handleJoinClick}
              className="btn-primary overflow-hidden cursor-pointer bg-brand-yellow hover:bg-[#ffe33b] text-black font-condensed text-xs font-bold uppercase py-3 sm:py-3.5 px-6 sm:px-7 rounded-full tracking-widest hover:scale-105 duration-200 transition-all relative shadow-[0_0_15px_rgba(255,220,24,0.3)] animate-pulse hover:animate-none flex items-center justify-center min-w-[110px] sm:min-w-[120px] w-full sm:w-auto"
            >
              <span className="relative z-10">Join Now</span>
              
              {/* Dynamic local Click Ripples */}
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className="absolute bg-white/40 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 animate-ripple"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: "120px",
                    height: "120px",
                  }}
                />
              ))}
            </button>
          </div>

        </div>
      </section>

      {/* 5. BRAND STATS / NUMBERS BAR SECTION */}
      <section className="px-4 md:px-8 py-6 sm:py-8 reveal scroll-scale">
        <div className="max-w-7xl mx-auto glass-card py-5 sm:py-7 px-3 sm:px-4 md:px-8 grid grid-cols-3 gap-2 md:gap-4 text-center stagger">
          
          <div className="stat-block">
            <h3 className="font-display text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white leading-none">
              <AnimatedCounter target={50000} suffix="+" />
            </h3>
            <p className="font-condensed text-[9px] sm:text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest mt-1 sm:mt-1.5">
              Active Members
            </p>
          </div>

          <div className="stat-block border-x border-white/10">
            <h3 className="font-display text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white leading-none">
              <AnimatedCounter target={500} suffix="+" />
            </h3>
            <p className="font-condensed text-[9px] sm:text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest mt-1 sm:mt-1.5">
              Premium Centers
            </p>
          </div>

          <div className="stat-block">
            <h3 className="font-display text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white leading-none">
              <AnimatedCounter target={10} suffix="M+" />
            </h3>
            <p className="font-condensed text-[9px] sm:text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest mt-1 sm:mt-1.5">
              Workouts Done
            </p>
          </div>

        </div>
      </section>

      {/* 3. INFINITE HORIZONTAL RUNNING MARQUEE STRIP */}
      <section className="py-4 sm:py-5 border-y border-white/5 bg-[#0d0d0d]/40 select-none overflow-hidden reveal">
        <div className="marquee-container w-full">
          <div className="marquee-track font-display text-2xl sm:text-3xl md:text-4xl text-neutral-700 uppercase flex gap-8 sm:gap-12 items-center tracking-widest">
            {/* Duplicated array to remove seams seamlessly as instructed */}
            {Array(5).fill([
              "Zumba", "HIIT", "Yoga", "Boxing Strike", "Strength", "Pilates", "Dance Fitness", "HRX Workout"
            ]).flat().map((item, index) => (
              <React.Fragment key={index}>
                <span className="hover:text-brand-pink hover:scale-105 duration-200 transition-all cursor-default text-neutral-600 hover:shadow-[0_0_12px_rgba(255,50,120,0.1)]">
                  {item}
                </span>
                {/* 3. slow rotating separator dots */}
                <div className="marquee-separator w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-brand-yellow shrink-0 animate-pulse" />
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP CULTPASS EXPANSION */}
      <section className="px-4 md:px-8 py-12 sm:py-16 md:py-20 relative reveal">
        <div className="energy-glow bg-brand-pink w-[200px] h-[200px] top-[15%] left-[20%] opacity-15 animate-pulse" />
        <div className="max-w-7xl mx-auto">
          
          <div className="text-left mb-6 sm:mb-8">
            <span className="text-brand-yellow text-xs font-bold tracking-widest uppercase block mb-1">PRO ACCESS BENEFITS</span>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide text-white">Unlock Unlimited Access</h3>
          </div>
          
          <div 
            onClick={onExplorePass}
            className="glass-card relative overflow-hidden group cursor-pointer border border-white/10 hover:border-brand-yellow/40 transition-all duration-500 rounded-2xl sm:rounded-3xl outline-none"
          >
            {/* Themed dark metallic backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] to-[#000000] z-0" />
            <img 
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuALAX3hWzGGEYeK7BlItD25ireo86L46Se8xAFinZUBBeRGn02j-PfczBZQpzl0q3yCDPGuoLrPrSwS0FPT4muFxbZa5vdg1OBUDltVaAkbQSUf7OeAPdp29WPCzSfErvI-a83k6N21Aq9obDSLJrW2dL98XTXSaJvT3_uy2mdk8uXy5FQ6Yzu55S8DL-qEWopOqCtCxapkcCHxi5FBXnCqoo7D9SAUVGOyA-mQiB8rAhPSg7hfP0TfFDSIWNHpu_6CVKgT7Vp7riEZ" 
              alt="Cult Pass dumbbells backdrop" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
            />
            
            <div className="relative z-10 p-5 sm:p-6 md:p-10 flex flex-col justify-between h-full min-h-[220px] sm:min-h-[260px]">
              
              <div className="flex flex-wrap items-center gap-2 mb-6 sm:mb-8">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0">
                  <Star size={14} fill="currentColor" className="animate-pulse text-brand-yellow sm:w-4 sm:h-4" />
                </div>
                <span className="font-display text-xl sm:text-2xl md:text-3xl tracking-widest text-white uppercase">CULT PASS</span>
                <span className="bg-brand-yellow/10 text-brand-yellow text-[9px] sm:text-[10px] font-bold py-0.5 sm:py-1 px-2 sm:px-2.5 rounded-full uppercase tracking-wider border border-brand-yellow/20">Elite Plan</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-auto">
                <div>
                  <p className="font-condensed text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-6 sm:mb-10">Starting At Only</p>
                  <p className="font-display text-2xl sm:text-3xl md:text-4xl text-neutral-100 flex items-start">
                    <span className="text-lg sm:text-xl mt-1 sm:mt-1.5 mr-0.5">₹</span>
                    <span>999</span>
                    <span className="font-sans text-xs text-neutral-400 self-end ml-1.5 mb-1 sm:mb-1.5">/ month</span>
                  </p>
                </div>
                
                <button className="self-start sm:self-center bg-transparent border border-white/25 hover:border-brand-yellow hover:bg-brand-yellow hover:text-black w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white transition-all duration-300 transform group-hover:translate-x-1">
                  <ArrowRight size={18} className="sm:w-5 sm:h-5" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
