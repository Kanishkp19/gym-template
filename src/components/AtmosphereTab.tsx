import React, { useState } from "react";
import { 
  Dumbbell, 
  MapPin, 
  Sparkles, 
  Flame, 
  MessageSquare, 
  ChevronRight, 
  Clock, 
  User, 
  X, 
  Calendar,
  CheckCircle2,
  Heart,
  TrendingUp,
  Award
} from "lucide-react";

// Standard CDNs for gorgeous premium gym assets
const GYM_ZONES = [
  {
    id: "zone-strength",
    title: "Iron Arena",
    category: "Strength Arena",
    description: "Equipped with premium Olympic barbells, custom bumper plates, solid steel kettlebells, and heavy-duty structural squat racks designed for absolute power.",
    ambience: "Hi-Intensity • High Contrast • Energetic Rock",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200",
    highlights: ["12 Squat Stations", "Dumbbells up to 150 lbs", "Competition Platforms"]
  },
  {
    id: "zone-cardio",
    title: "Velocity Lane",
    category: "Cardio Zone",
    description: "High-spec modern treadmills, air bikes, rowing ergometers, and curved mechanical runners facing dynamic ambient light bars sync'd to your heart-rate.",
    ambience: "Immersive Neon • Kinetic Beats",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200",
    highlights: ["Slat-Belt Treadmills", "Concept2 Rowers", "Dynamic HR Tracking Screens"]
  },
  {
    id: "zone-hiit",
    title: "Pulse Hub",
    category: "Pulse HIIT",
    description: "A padded combat turf track zone with battle ropes, medicine ball slam walls, plyometric blocks, and custom sound transducers pumping premium low-frequency sub-bass.",
    ambience: "Strobe Orange • Acoustic Sub-Woofers",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200",
    highlights: ["25m Indoor Sled Turf", "Sound-insulated Slam Walls", "MyZone Integrations"]
  },
  {
    id: "zone-yoga",
    title: "Breathe Sanctuary",
    category: "Mind-Body Sanctuary",
    description: "Quiet bamboo floors, ambient aromatherapy diffusers, acoustic ceiling clouds, and custom architectural soft dimming lights to guide your centered focus.",
    ambience: "Warm Gold • Soundscapes • Essential Oils",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200",
    highlights: ["Natural Bamboo Flooring", "Infrared Heat Panels", "Premium Cork Blocks & Mats"]
  },
  {
    id: "zone-recovery",
    title: "Zen Recovery Lounge",
    category: "Active Recovery Loft",
    description: "After-workout recovery center with state-of-the-art cold plunge baths, dry Swedish saunas, standard compression boots, and massage hyper-guns.",
    ambience: "Cool Mint • Ambient Chillout • Hydro-mist",
    image: "https://images.unsplash.com/photo-1571731956672-f2b94d7db0cb?q=80&w=1200",
    highlights: ["Cryo-Cold Plunge Pool", "Therapeutic Dry Sauna", "Normatec Compression Bay"]
  }
];

interface Coach {
  id: string;
  name: string;
  role: string;
  avatar: string;
  specialties: string[];
  certifications: string[];
  quote: string;
  bio: string;
  metric: string;
  metricLabel: string;
}

const COACHES: Coach[] = [
  {
    id: "dave",
    name: "Coach Dave",
    role: "HIIT & Strength Master Trainer",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbTiNxobqOJizcx-CKLCBZBmceRN9ukrkZOmXzExDYMC7TzZpkyS7Cccpc8otNTvi1oiz_qFM8LZgRup8ir-HH4ZEed_v_Uub1NtxrDb2C1o_dSPgqSEuwsUprnAbSlT7MIMJK4ojhFdtQn5Nymi_CaMxW4d_PBMEr8JVgRlfTwI_USZEk12TKmWMVK5thjK_6YTx4HXn_M5frrs6ukud-VI3SN3ZcDSarcHOHEI1c5ahoJ6Q0yZq7bPfwjXLXN6Eo6kOVplmANa8R",
    specialties: ["Powerlifting", "Metabolic Conditioning", "Athletic Prep"],
    certifications: ["CSCS *D", "OSES Nutrition Spec", "CPR/AED Certified"],
    quote: "Excuses burn zero calories, but dynamic grit builds relentless internal armor. Let us lift.",
    bio: "With over 12 years of coaching elite athletes, Dave specializes in transforming intermediate lifters into powerhouse powerlifters. His technical posture breakdowns ensure safety at heavy physical loads.",
    metric: "12,000+",
    metricLabel: "Coached Hours"
  },
  {
    id: "marcus",
    name: "Coach Marcus",
    role: "Yoga & Kinetic Alignment Coach",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQs7FH5a65-LWJ7-k46gAoRXQlYSQPCG5gN-kr_jkA-pyjv6qEVErLyvoqdDGop5Mbcyw2RNc--ROkG05q0WTuqIsixlwfiEk5e9VkPoNAmgIOKvtFsFnu9tzI_Bm9fmkC1sagY9oAkxYbavrj-oS6e7MNdCJi1WcO0sG_N1RwmlrveJI1irnK6Oor2MIwx8t3xjKet03QmgLWdmKjIsyNBfPfJS64zQ7O18lWAcpIsTRTNRAWgPtjMlItTi33ZrErCPf6ZAYb6_lr",
    specialties: ["Asana Vinyasa Flows", "Active Mobility Corrections", "Breathwork"],
    certifications: ["RYT-500 Yoga Alliance", "FMS Functional Movement", "Therapeutic Rehab"],
    quote: "True stability starts with breath synchronization. Balance the mind, refine the vessel.",
    bio: "Marcus combines eastern yoga posture precision with biomechanically sound kinetic rehab. Perfect for building deep core structural armor and elastic tissue longevity.",
    metric: "10 Years",
    metricLabel: "Sanskrit Study"
  },
  {
    id: "rachel",
    name: "Coach Rachel",
    role: "Combat Agility & Boxing Director",
    avatar: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=150&auto=format&fit=crop",
    specialties: ["Heavy-bag Combat Drills", "Cardio Kickboxing", "Hand-eye Reflexes"],
    certifications: ["WBA Certified Trainer", "PES Speed Specialization", "Youth Fitness Certified"],
    quote: "Rhythm wins battles. Sync your speed with strategy and let every combination speak power.",
    bio: "Former professional featherweight competitor with a fiery passion for functional speed. Rachel’s bag drills and reflex drills are highly intense but insanely rhythmic.",
    metric: "24-2",
    metricLabel: "Pro Fight Record"
  },
  {
    id: "ananya",
    name: "Coach Ananya",
    role: "Elite Dance Fitness Coordinator",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=150&auto=format&fit=crop",
    specialties: ["Cardio Dance Choreography", "Zumba Sync", "Aerobic Rhythm Blast"],
    certifications: ["ZIN Licensed Instructor", "ACE Group Fit Certification", "Nutrition Coach"],
    quote: "Don’t count the steps; make every step count! Energy is contagious, let us explode.",
    bio: "Ananya brings maximum positivity and high-speed rhythmic dance fitness. She blends explosive cardio exercises with fun dance routines to create an absolute calorie furnace.",
    metric: "500k+",
    metricLabel: "Calories Melted"
  }
];

export default function AtmosphereTab() {
  const [selectedZone, setSelectedZone] = useState<typeof GYM_ZONES[0] | null>(null);
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  
  // 1-on-1 booking states
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingTrainer, setBookingTrainer] = useState<Coach | null>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [focusArea, setFocusArea] = useState("general");
  const [hasBooked, setHasBooked] = useState(false);

  // Motivational quote state
  const [currentQuoteText, setCurrentQuoteText] = useState("");
  const [quoteCoachName, setQuoteCoachName] = useState("");

  const handleShowQuote = (coach: Coach) => {
    setCurrentQuoteText(coach.quote);
    setQuoteCoachName(coach.name);
  };

  const startBooking = (coach: Coach) => {
    setBookingTrainer(coach);
    setShowBookingModal(true);
    setHasBooked(false);
    // Auto populate dates for consistency
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 2);
    setBookingDate(nextWeek.toISOString().split('T')[0]);
    setBookingTime("10:00 AM");
  };

  const confirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) {
      alert("Please fill in preferred date and time.");
      return;
    }
    setHasBooked(true);
    setTimeout(() => {
      setShowBookingModal(false);
      alert(`Success! Private 1-on-1 session booked with ${bookingTrainer?.name} focusing on ${focusArea.toUpperCase()}.\nDate: ${bookingDate} | Time: ${bookingTime}.\nCheck your email for instructions.`);
    }, 1200);
  };

  // Get filtered zones
  const filteredZones = activeFilter === "All" 
    ? GYM_ZONES 
    : GYM_ZONES.filter(z => z.category.toLowerCase().includes(activeFilter.toLowerCase()) || z.title.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <div className="relative bg-black min-h-screen text-white pt-24 pb-12 overflow-hidden select-none">
      
      {/* Visual Ambient Aura elements */}
      <div className="energy-glow bg-brand-pink w-[380px] h-[380px] top-[15%] right-[-100px] glow-pink opacity-[0.08]" />
      <div className="energy-glow bg-brand-yellow w-[320px] h-[320px] bottom-[25%] left-[-100px] glow-yellow opacity-[0.08]" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* SECTION HEADER: THE ATMOSPHERE */}
        <div className="mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-brand-pink/10 border border-brand-pink/20 px-3.5 py-1.5 rounded-full text-brand-pink text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="animate-pulse text-brand-pink" size={12} />
            <span>Premium Cult Fitness Layouts</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tight text-white">
            THE ATMOSPHERE
          </h2>
          <p className="font-sans text-neutral-400 text-sm md:text-base mt-3 max-w-xl leading-relaxed">
            Step into a highly-focused physical environment designed to eliminate noise, synchronize acoustics, and fuel kinetic performance.
          </p>
        </div>

        {/* GALLERIES FILTER GROUP */}
        <div className="flex flex-wrap gap-2 mb-8 reveal">
          {["All", "Strength", "Cardio", "Pulse", "Sanctuary", "Recovery"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-condensed text-xs font-bold uppercase py-2 px-5 rounded-full tracking-widest cursor-pointer transition-all duration-300 ${
                (filter === "All" && activeFilter === "All") || (activeFilter === filter)
                  ? "bg-brand-pink text-white shadow-[0_0_12px_rgba(255,50,120,0.3)]"
                  : "bg-neutral-900 text-neutral-400 hover:text-white border border-white/5 hover:bg-neutral-800"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* ZONES GALLERY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24 reveal">
          {filteredZones.map((zone) => (
            <div
              key={zone.id}
              onClick={() => setSelectedZone(zone)}
              className="glass-card group cursor-pointer border border-white/10 hover:border-brand-pink/40 rounded-2xl overflow-hidden transition-all duration-500 relative flex flex-col justify-end min-h-[340px]"
            >
              {/* Image backdrop container */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-transparent z-10" />
                <img 
                  referrerPolicy="no-referrer"
                  src={zone.image}
                  alt={zone.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-90"
                />
              </div>

              {/* Card Contents */}
              <div className="relative z-20 p-6 flex flex-col justify-end">
                <span className="text-[10px] text-brand-pink font-bold uppercase tracking-widest bg-brand-pink/10 border border-brand-pink/20 px-2 py-0.5 rounded-full self-start mb-3">
                  {zone.category}
                </span>
                
                <h3 className="font-display text-2xl uppercase text-white tracking-wide mb-1 flex items-center justify-between group-hover:text-brand-pink transition-colors">
                  <span>{zone.title}</span>
                  <ChevronRight size={18} className="transform group-hover:translate-x-1 duration-200" />
                </h3>
                
                <p className="font-sans text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">
                  {zone.description}
                </p>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] text-neutral-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Flame size={12} className="text-brand-yellow" />
                    <span>{zone.ambience.split("•")[0]}</span>
                  </span>
                  <span>{zone.highlights.length} Features</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION HEADER: MEET YOUR COACHES */}
        <div className="mb-14 reveal border-t border-white/5 pt-20">
          <div className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 px-3.5 py-1.5 rounded-full text-brand-yellow text-xs font-semibold uppercase tracking-widest mb-4">
            <Award className="animate-bounce text-brand-yellow" size={12} />
            <span>Certified Elite Coaching Roster</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9] tracking-tight text-white">
            MEET YOUR COACHES
          </h2>
          <p className="font-sans text-neutral-400 text-sm md:text-base mt-3 max-w-xl leading-relaxed">
            Work side-by-side with certified dynamic fitness technicians. Our team builds comprehensive movement plans tailored to optimize results safely.
          </p>
        </div>

        {/* COACHES CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 reveal">
          {COACHES.map((coach) => (
            <div 
              key={coach.id} 
              className="glass-card group border border-white/10 hover:border-brand-yellow/40 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative"
            >
              <div>
                {/* Photo Header */}
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-5 bg-neutral-900 border border-white/5">
                  <img 
                    referrerPolicy="no-referrer"
                    src={coach.avatar} 
                    alt={coach.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent z-10" />
                  
                  {/* Badge metric overlay */}
                  <div className="absolute bottom-3 left-3 z-20 flex flex-col">
                    <span className="font-display text-lg text-white font-black leading-none">{coach.metric}</span>
                    <span className="font-sans text-[8px] text-neutral-400 font-semibold uppercase tracking-wider">{coach.metricLabel}</span>
                  </div>
                </div>

                {/* Identity */}
                <span className="text-[10px] text-brand-yellow font-condensed font-bold uppercase tracking-widest block mb-1">
                  {coach.role}
                </span>
                <h3 className="font-display text-xl uppercase tracking-wide text-neutral-100 group-hover:text-brand-yellow transition-colors mb-2">
                  {coach.name}
                </h3>
                
                <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-4 line-clamp-3">
                  {coach.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {coach.specialties.map((spec, sIdx) => (
                    <span 
                      key={sIdx}
                      className="bg-neutral-900 border border-white/5 text-neutral-300 text-[9px] py-1 px-2.5 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interaction Buttons row */}
              <div className="space-y-2 mt-auto">
                <button
                  onClick={() => handleShowQuote(coach)}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-brand-yellow text-xs font-semibold uppercase py-2.5 px-4 rounded-xl border border-white/5 transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
                >
                  <MessageSquare size={13} />
                  <span>Trainer Tip Quote</span>
                </button>

                <button
                  onClick={() => startBooking(coach)}
                  className="w-full bg-brand-yellow hover:bg-[#ffe234] text-black text-xs font-bold uppercase py-2.5 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
                >
                  <User size={13} />
                  <span>Book Private 1:1</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* MOTIVATIONAL POPUP QUOTE BANNER */}
        {currentQuoteText && (
          <div className="glass-card border border-brand-yellow/30 bg-brand-yellow/[0.03] p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-fade-in mb-16">
            <div className="flex items-start gap-3">
              <span className="text-4xl text-brand-yellow font-serif leading-none shrink-0">“</span>
              <div>
                <p className="font-sans text-sm md:text-base italic text-neutral-200 mt-1 leading-relaxed">
                  {currentQuoteText}
                </p>
                <p className="font-condensed text-xs text-brand-yellow uppercase tracking-widest mt-2">
                  — {quoteCoachName}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setCurrentQuoteText("")}
              className="text-neutral-500 hover:text-white border border-white/10 hover:border-white/30 rounded-full w-8 h-8 flex items-center justify-center shrink-0 cursor-pointer duration-200 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        )}

      </div>

      {/* --- SELECTED ZONE LIGHTBOX DIALOG --- */}
      {selectedZone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="glass-card max-w-2xl w-full border border-white/10 hover:border-brand-pink/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            <div className="relative h-[250px] sm:h-[300px]">
              <img 
                referrerPolicy="no-referrer"
                src={selectedZone.image} 
                alt={selectedZone.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent" />
              <button
                onClick={() => setSelectedZone(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 border border-white/15 focus:outline-none cursor-pointer duration-200"
              >
                <X size={18} />
              </button>

              <div className="absolute bottom-4 left-6">
                <span className="text-[10px] text-brand-pink font-bold uppercase tracking-widest bg-brand-pink/20 border border-brand-pink/30 px-3 py-1 rounded-full">
                  {selectedZone.category}
                </span>
                <h3 className="font-display text-3xl text-white uppercase mt-2 tracking-wide">
                  {selectedZone.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h4 className="font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-1.5 font-bold">Atmospheric Setup</h4>
                <p className="font-sans text-sm text-neutral-300 leading-relaxed">
                  {selectedZone.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                <div>
                  <h4 className="font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1">
                    <Heart size={12} className="text-brand-pink" />
                    <span>Acoustic Energy</span>
                  </h4>
                  <p className="font-sans text-xs text-neutral-300">
                    {selectedZone.ambience}
                  </p>
                </div>

                <div>
                  <h4 className="font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-2 font-bold flex items-center gap-1">
                    <TrendingUp size={12} className="text-brand-yellow" />
                    <span>Key Specs Included</span>
                  </h4>
                  <ul className="font-sans text-xs text-neutral-300 space-y-1">
                    {selectedZone.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-1">
                        <CheckCircle2 size={10} className="text-brand-green shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedZone(null)}
                  className="bg-brand-pink hover:bg-brand-pink/95 text-white font-condensed text-xs font-bold uppercase py-2.5 px-6 rounded-full tracking-widest cursor-pointer duration-200"
                >
                  Close Exploration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- 1-ON-1 SESSION BOOKING SCHEDULER MODAL --- */}
      {showBookingModal && bookingTrainer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/95 backdrop-blur-sm animate-fade-in">
          <div className="glass-card max-w-md w-full border border-brand-yellow/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,220,24,0.1)]">
            
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-brand-yellow/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-yellow/30 shrink-0">
                  <img 
                    referrerPolicy="no-referrer"
                    src={bookingTrainer.avatar} 
                    alt={bookingTrainer.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg uppercase text-white tracking-wide">1:1 with {bookingTrainer.name}</h3>
                  <p className="font-sans text-[10px] text-neutral-400">{bookingTrainer.role}</p>
                </div>
              </div>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-neutral-500 hover:text-white rounded-full p-1 cursor-pointer duration-150"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={confirmBooking} className="p-6 space-y-5">
              
              {/* Note about credentials */}
              <div className="flex gap-2 bg-neutral-900/60 p-3 rounded-lg border border-white/5 text-[10px] text-neutral-400 font-sans leading-relaxed">
                <Clock size={16} className="text-brand-yellow shrink-0" />
                <span>Private hourly slots are optimized for biomechanical lifting posture adjustments, custom sports nutrition planning, and high-intensity reflex work.</span>
              </div>

              <div>
                <label className="block font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-2 font-bold select-none">
                  Focus Muscle Group / Training Goal
                </label>
                <select
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 focus:border-brand-yellow text-white text-xs font-sans p-3 rounded-xl focus:outline-none"
                >
                  <option value="general">Posture Correction & Biomechanics</option>
                  <option value="strength">Heavy Barbell Power & Lifting Prep</option>
                  <option value="cardio">VO2 Max Stamina & Cardio Pacing</option>
                  <option value="boxing">Combat Coordination & Strike Combos</option>
                  <option value="nutrition">Sustained Daily Macro Nutrition Consultation</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-2 font-bold select-none">
                    Select Date
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 focus:border-brand-yellow text-white text-xs font-sans p-3 rounded-xl focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-condensed text-xs text-neutral-400 uppercase tracking-wider mb-2 font-bold select-none">
                    Preferred Time Slot
                  </label>
                  <select
                    value={bookingTime}
                    required
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 focus:border-brand-yellow text-white text-xs font-sans p-3 rounded-xl focus:outline-none"
                  >
                    <option value="06:00 AM">06:00 AM - Morning Blast</option>
                    <option value="08:30 AM">08:30 AM - Early Active</option>
                    <option value="10:00 AM">10:00 AM - Midday Recovery</option>
                    <option value="03:30 PM">03:30 PM - Post-Work Focus</option>
                    <option value="06:00 PM">06:00 PM - Sunset Grind</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 flex gap-3 select-none">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 text-xs font-semibold uppercase py-3.5 px-4 rounded-xl border border-white/5 cursor-pointer duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={hasBooked}
                  className="flex-1 bg-brand-yellow hover:bg-[#ffe234] text-black text-xs font-bold uppercase py-3.5 px-4 rounded-xl cursor-pointer duration-200 flex items-center justify-center gap-2"
                >
                  {hasBooked ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Securing...</span>
                    </>
                  ) : (
                    <>
                      <Calendar size={13} />
                      <span>Confirm Booking</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
