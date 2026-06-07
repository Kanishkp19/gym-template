import React, { useState } from "react";
import { Search, Dumbbell, Sparkles, Filter, CheckCircle2, Clock, Smile, ArrowRight } from "lucide-react";
import { WorkoutCard, ScheduledClass } from "../types";

interface WorkoutsTabProps {
  catalog: WorkoutCard[];
  scheduledClasses: ScheduledClass[];
  onToggleBooking: (classId: string) => void;
}

export default function WorkoutsTab({ catalog, scheduledClasses, onToggleBooking }: WorkoutsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [bookingToast, setBookingToast] = useState<string | null>(null);

  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredCatalog = catalog.filter((workout) => {
    const matchesSearch = 
      workout.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workout.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workout.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDifficulty = 
      selectedDifficulty === "All" || workout.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesDifficulty;
  });

  const triggerBookingToast = (title: string, booked: boolean) => {
    setBookingToast(`${title} is now ${booked ? "Removed from" : "Added to"} your book schedule!`);
    setTimeout(() => {
      setBookingToast(null);
    }, 2800);
  };

  const borderColors = {
    yellow: "border-brand-yellow/30 text-brand-yellow bg-brand-yellow/10",
    blue: "border-brand-blue/30 text-brand-blue bg-brand-blue/10",
    pink: "border-brand-pink/30 text-brand-pink bg-brand-pink/10",
    green: "border-brand-green/30 text-brand-green bg-brand-green/10"
  };

  return (
    <div className="relative pt-24 px-4 md:px-8 max-w-7xl mx-auto select-none bg-black">
      {/* Background Energy Glows */}
      <div className="energy-glow bg-brand-blue w-[350px] h-[350px] top-[-50px] left-[-150px] opacity-15 animate-pulse" />
      <div className="energy-glow bg-brand-pink w-[250px] h-[250px] bottom-[-50px] right-[-50px] opacity-10 animate-pulse" style={{ animationDelay: "1s" }} />

      {/* 13. Secure Toast Notification */}
      {bookingToast && (
        <div className="fixed bottom-24 right-4 z-50 bg-brand-pink border border-brand-pink/30 text-white font-condensed text-normal uppercase tracking-wider font-semibold py-3 px-6 rounded-lg shadow-[0_4px_24px_rgba(255,50,120,0.3)] animate-fade-up flex items-center gap-2">
          <CheckCircle2 className="text-brand-green animate-bounce" size={18} />
          <span>{bookingToast}</span>
        </div>
      )}

      {/* 4a. Page Section Header Reveal */}
      <div className="mb-10 text-left reveal">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-white uppercase leading-none">
          EXPLORE WORKOUTS
        </h2>
        <p className="font-sans text-neutral-400 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
          Push your limits with our premium selection of high-intensity classes and mindful practices. Filter by target metrics, search formats or reserve live studio slots in real-time.
        </p>
      </div>

      {/* 4a. Real-time Filter & Search Panel Reveal */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-10 bg-neutral-900/40 p-4 rounded-xl border border-white/5 backdrop-blur-md reveal">
        {/* Text Search Input */}
        <div className="md:col-span-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
          <input
            type="text"
            placeholder="Search workouts (e.g. Yoga, Boxing, HIIT...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#161616] text-white pl-10 pr-4 py-2.5 rounded-lg text-sm border border-white/10 focus:border-brand-yellow/30 focus:outline-none transition-colors"
          />
        </div>

        {/* Difficulty Level Filters */}
        <div className="md:col-span-6 flex flex-wrap items-center gap-2 sm:justify-end">
          <span className="text-xs text-neutral-400 font-sans flex items-center gap-1 mr-2">
            <Filter size={12} />
            Set Difficulty:
          </span>
          {difficulties.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedDifficulty(level)}
              className={`text-xs px-3 py-1.5 rounded-full font-sans font-semibold transition-all hover:scale-95 duration-150 ${
                selectedDifficulty === level
                  ? "bg-brand-yellow text-black"
                  : "bg-white/5 text-neutral-400 hover:text-white"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* 4b & 4c. Workouts Grid & Card Advanced Hovers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 stagger">
        {filteredCatalog.map((workout) => (
          <div 
            key={workout.id} 
            className="workout-card reveal-scale glass-card group flex flex-col justify-between overflow-hidden relative min-h-[384px] p-6 rounded-2xl border border-white/5 hover:border-white/10"
          >
            {/* Background cover image style with smooth zoom transitions */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
              <img 
                referrerPolicy="no-referrer"
                src={workout.image} 
                alt={workout.title} 
                className="card-image w-full h-full object-cover opacity-60"
              />
            </div>

            {/* Top Category Badge */}
            <div className="relative z-20 flex justify-between items-start">
              <span className={`card-tag font-condensed text-xs font-bold uppercase tracking-widest px-3 py-1 border rounded-full ${borderColors[workout.tagColor]}`}>
                {workout.category}
              </span>
              <span className="text-neutral-400 font-sans text-xs bg-black/40 px-2.5 py-1 rounded backdrop-blur-sm">
                ⏱ {workout.durationMin} min
              </span>
            </div>

            {/* Lower Content with sliding and fade indicators */}
            <div className="relative z-20 mt-auto pt-16">
              <h3 className="card-title font-display text-3xl text-neutral-100 uppercase tracking-wide group-hover:text-brand-yellow duration-300 transition-colors flex items-center justify-between gap-2">
                <span>{workout.title}</span>
                <ArrowRight size={20} className="card-arrow text-brand-yellow shrink-0" />
              </h3>
              
              <p className="font-sans text-xs text-neutral-300 mt-2 line-clamp-2">
                {workout.description}
              </p>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
                <span className="font-sans text-xs text-neutral-500 font-medium">
                  Difficulty: <span className="text-brand-yellow">{workout.difficulty}</span>
                </span>
                
                <button 
                  onClick={() => {
                    const matchedClass = scheduledClasses.find(c => c.title.toLowerCase().substring(0, 4) === workout.title.toLowerCase().substring(0, 4));
                    if (matchedClass) {
                      onToggleBooking(matchedClass.id);
                      triggerBookingToast(matchedClass.title, matchedClass.booked);
                    } else {
                      alert(`Successfully reserved a private training voucher for ${workout.title}!`);
                    }
                  }}
                  className="btn-primary golden-gradient-bg text-black font-condensed font-bold text-xs uppercase tracking-widest py-2 px-5 rounded-lg"
                >
                  Book Session
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredCatalog.length === 0 && (
          <div className="col-span-full py-16 text-center text-neutral-500 bg-neutral-900/20 rounded-2xl border border-dashed border-white/10 animate-fade-up">
            <Smile size={32} className="mx-auto mb-2 text-neutral-600 animate-bounce" />
            <p className="font-sans text-sm">No workout matches found for "{searchQuery}". Try selecting Intermediate or Advanced!</p>
          </div>
        )}
      </div>

      {/* Available Daily Studio Slots */}
      <section className="mb-12 reveal">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-2xl tracking-widest text-[#e2e2e2] uppercase">Live Studio Booking</h3>
          <span className="text-xs font-sans text-neutral-500">📍 Near Los Angeles, CA</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 stagger">
          {scheduledClasses.map((cl) => (
            <div 
              key={cl.id} 
              className={`reveal-scale glass-card p-5 border flex flex-col justify-between gap-4 transition-all duration-300 ${
                cl.booked ? "border-brand-yellow/30 bg-brand-yellow/[0.02]" : "border-white/5"
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-neutral-800 rounded-lg flex flex-col items-center justify-center border border-white/10 text-center shrink-0">
                    <span className="font-condensed text-[10px] text-brand-yellow leading-none font-bold uppercase">{cl.day}</span>
                    <span className="font-display text-2xl text-white leading-none mt-1">{cl.dateStr}</span>
                  </div>
                  <div>
                    <h4 className="font-condensed text-base font-bold text-white uppercase tracking-wider">{cl.title}</h4>
                    <p className="font-sans text-[10px] text-neutral-500 uppercase font-semibold">{cl.category}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-neutral-400 font-sans py-2 border-y border-white/5">
                <Clock size={12} className="text-brand-yellow" />
                <span>{cl.timeStr} • {cl.room}</span>
              </div>

              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                  <img 
                    referrerPolicy="no-referrer"
                    src={cl.trainerAvatar} 
                    alt={cl.trainerName} 
                    className="w-6 h-6 rounded-full object-cover border border-white/10"
                  />
                  <span className="font-sans text-[10px] text-neutral-400">{cl.trainerName}</span>
                </div>

                <button 
                  onClick={() => {
                    onToggleBooking(cl.id);
                    triggerBookingToast(cl.title, cl.booked);
                  }}
                  className={`font-condensed text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded hover:scale-95 duration-150 transition-transform ${
                    cl.booked 
                      ? "bg-brand-yellow text-black" 
                      : "bg-[#1f1f1f] border border-white/10 text-white hover:bg-neutral-800"
                  }`}
                >
                  {cl.booked ? "Booked" : "Book Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
