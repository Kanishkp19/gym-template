import React, { useState } from "react";
import { Home, Dumbbell, CreditCard, User, Flame } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeTab from "./components/HomeTab";
import WorkoutsTab from "./components/WorkoutsTab";
import AtmosphereTab from "./components/AtmosphereTab";
import PassTab from "./components/PassTab";
import ProfileTab from "./components/ProfileTab";
import { 
  INITIAL_PROFILE, 
  WORKOUTS_CATALOG, 
  PLANS_CATALOG, 
  DEFAULT_CLASSES, 
  ACTIVITY_LOG_HISTORY 
} from "./data";
import { MemberProfile, ScheduledClass, ActivityItem } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [profile, setProfile] = useState<MemberProfile>(INITIAL_PROFILE);
  const [scheduledClasses, setScheduledClasses] = useState<ScheduledClass[]>(DEFAULT_CLASSES);
  const [activityLogs, setActivityLogs] = useState<ActivityItem[]>(ACTIVITY_LOG_HISTORY);

  // Toggle booking slots
  const handleToggleBooking = (classId: string) => {
    setScheduledClasses((prev) => 
      prev.map((c) => {
        if (c.id === classId) {
          const nextState = !c.booked;
          
          // If booked, append to activity log
          if (nextState) {
            const newLog: ActivityItem = {
              id: `act-${Date.now()}`,
              title: `${c.title} Booking`,
              category: c.category,
              dateStr: "Reserved",
              durationMin: 45,
              status: "Completed"
            };
            setActivityLogs((prevLogs) => [newLog, ...prevLogs]);
            
            // Increment profile stats metrics slightly for immersive feedback loops
            setProfile((prevProf) => ({
              ...prevProf,
              workoutsDone: prevProf.workoutsDone + 1,
              caloriesBurnt: prevProf.caloriesBurnt + 450,
              hoursActive: prevProf.hoursActive + 1
            }));
          } else {
            // Deduct profiling stats metrics slightly upon cancellation
            setProfile((prevProf) => ({
              ...prevProf,
              workoutsDone: Math.max(0, prevProf.workoutsDone - 1),
              caloriesBurnt: Math.max(0, prevProf.caloriesBurnt - 450),
              hoursActive: Math.max(0, prevProf.hoursActive - 1)
            }));
          }
          return { ...c, booked: nextState };
        }
        return c;
      })
    );
  };

  // Modify user profile data
  const handleUpdateProfile = (newProfileProps: Partial<MemberProfile>) => {
    setProfile((prev) => ({
      ...prev,
      ...newProfileProps
    }));
  };

  // Handle plan purchase upgrades
  const handleUpgradeProfile = (isElitePurchase: boolean) => {
    setProfile((prev) => ({
      ...prev,
      elitePlan: isElitePurchase,
      caloriesBurnt: prev.caloriesBurnt + 1000, // custom bonus calories
      workoutsDone: prev.workoutsDone + 2
    }));
    setActiveTab("profile"); // View updated membership metrics immediately
  };

  // Automated global Scroll Reveal observer system
  React.useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target); // fire once
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -48px 0px"
      }
    );

    const timeoutId = setTimeout(() => {
      const elements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale"
      );
      elements.forEach((el) => revealObserver.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      revealObserver.disconnect();
    };
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-brand-yellow/30 relative flex flex-col justify-between">
      
      {/* Dynamic Header Component */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profile={profile} 
      />

      {/* Main Responsive Layout Canvas */}
      <main className="flex-grow pb-24 md:pb-6">
        {activeTab === "home" && (
          <HomeTab 
            onExploreWorkouts={() => setActiveTab("workouts")}
            onExplorePass={() => setActiveTab("pass")}
            onExploreProfile={() => setActiveTab("profile")}
          />
        )}

        {activeTab === "workouts" && (
          <WorkoutsTab 
            catalog={WORKOUTS_CATALOG}
            scheduledClasses={scheduledClasses}
            onToggleBooking={handleToggleBooking}
          />
        )}

        {activeTab === "atmosphere" && (
          <AtmosphereTab />
        )}

        {activeTab === "pass" && (
          <PassTab 
            plans={PLANS_CATALOG}
            profile={profile}
            onUpgradeProfile={handleUpgradeProfile}
          />
        )}

        {activeTab === "profile" && (
          <ProfileTab 
            profile={profile}
            scheduledClasses={scheduledClasses}
            activityLogs={activityLogs}
            onToggleBooking={handleToggleBooking}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      {/* Shared Footer Content Block */}
      <Footer />

      {/* Bottom Sticky Tab-Bar designed for Mobile Screens */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-[#111111]/90 backdrop-blur-xl border-t border-white/5 md:hidden">
        
        {/* Home option */}
        <button 
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center justify-center transition-transform hover:scale-95 duration-200 w-16 focus:outline-none ${
            activeTab === "home" ? "text-brand-yellow" : "text-neutral-500"
          }`}
        >
          <Home size={22} className={activeTab === "home" ? "fill-brand-yellow/10" : ""} />
          <span className="font-condensed text-[10px] uppercase font-semibold mt-1 tracking-wider">Home</span>
        </button>

        {/* Workouts option */}
        <button 
          onClick={() => setActiveTab("workouts")}
          className={`flex flex-col items-center justify-center transition-transform hover:scale-95 duration-200 w-16 focus:outline-none ${
            activeTab === "workouts" ? "text-brand-yellow" : "text-neutral-500"
          }`}
        >
          <Dumbbell size={22} className={activeTab === "workouts" ? "fill-brand-yellow/10" : ""} />
          <span className="font-condensed text-[10px] uppercase font-semibold mt-1 tracking-wider">Workouts</span>
        </button>

        {/* Atmosphere option */}
        <button 
          onClick={() => setActiveTab("atmosphere")}
          className={`flex flex-col items-center justify-center transition-transform hover:scale-95 duration-200 w-16 focus:outline-none ${
            activeTab === "atmosphere" ? "text-brand-yellow" : "text-neutral-500"
          }`}
        >
          <Flame size={22} className={activeTab === "atmosphere" ? "fill-brand-yellow/10" : ""} />
          <span className="font-condensed text-[10px] uppercase font-semibold mt-1 tracking-wider">Vibe</span>
        </button>

        {/* Pass option */}
        <button 
          onClick={() => setActiveTab("pass")}
          className={`flex flex-col items-center justify-center transition-transform hover:scale-95 duration-200 w-16 focus:outline-none ${
            activeTab === "pass" ? "text-brand-yellow" : "text-neutral-500"
          }`}
        >
          <CreditCard size={22} className={activeTab === "pass" ? "fill-brand-yellow/10" : ""} />
          <span className="font-condensed text-[10px] uppercase font-semibold mt-1 tracking-wider">Pass</span>
        </button>

        {/* Profile option */}
        <button 
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center justify-center transition-transform hover:scale-95 duration-200 w-16 focus:outline-none ${
            activeTab === "profile" ? "text-brand-yellow" : "text-neutral-500"
          }`}
        >
          <User size={22} className={activeTab === "profile" ? "fill-brand-yellow/10" : ""} />
          <span className="font-condensed text-[10px] uppercase font-semibold mt-1 tracking-wider font-bold">Profile</span>
        </button>

      </nav>

    </div>
  );
}

