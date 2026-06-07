import React, { useState } from "react";
import { 
  Flame, Dumbbell, Timer, Trophy, CheckCircle, 
  Calendar, Clock, User, Edit3, Save, MapPin, 
  X, Sparkles, Plus, CheckCircle2 
} from "lucide-react";
import { MemberProfile, ScheduledClass, ActivityItem } from "../types";

interface ProfileTabProps {
  profile: MemberProfile;
  scheduledClasses: ScheduledClass[];
  activityLogs: ActivityItem[];
  onToggleBooking: (classId: string) => void;
  onUpdateProfile: (newProfile: Partial<MemberProfile>) => void;
}

export default function ProfileTab({ 
  profile, 
  scheduledClasses, 
  activityLogs, 
  onToggleBooking,
  onUpdateProfile 
}: ProfileTabProps) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedStudio, setEditedStudio] = useState(profile.studio);
  const [editedWorkouts, setEditedWorkouts] = useState(profile.workoutsDone);
  const [editedCalories, setEditedCalories] = useState(profile.caloriesBurnt);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editedName,
      studio: editedStudio,
      workoutsDone: Number(editedWorkouts),
      caloriesBurnt: Number(editedCalories)
    });
    setEditModalOpen(false);
    alert("Profile metrics synchronized successfully!");
  };

  const handleQuickAddCalories = () => {
    onUpdateProfile({
      caloriesBurnt: profile.caloriesBurnt + 350,
      workoutsDone: profile.workoutsDone + 1
    });
    alert("🔥 Nice! Logged +350 Calories and +1 Workout Done for today.");
  };

  return (
    <div className="relative pt-24 px-4 md:px-8 max-w-7xl mx-auto pb-12 animate-fade-up">
      {/* Background Energy Glows */}
      <div className="energy-glow bg-brand-yellow w-[300px] h-[300px] top-[15%] left-[-100px] opacity-15" />
      <div className="energy-glow bg-brand-green w-[250px] h-[250px] bottom-[25%] right-[-100px] opacity-10" />

      {/* Member Profile Banner Header */}
      <section className="mb-10 bg-neutral-900/20 p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          
          {/* Avatar frame */}
          <div className="relative shrink-0">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-brand-yellow shrink-0 shadow-[0_0_24px_rgba(255,220,24,0.2)]">
              <img 
                referrerPolicy="no-referrer"
                src={profile.avatar} 
                alt={profile.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-[-12px] md:bottom-2 bg-brand-yellow text-black font-condensed text-[10px] font-bold px-3 py-1 rounded-full border border-black uppercase tracking-widest whitespace-nowrap shadow-[0_4px_12px_rgba(255,220,24,0.3)]">
              {profile.elitePlan ? "ELITE MEMBER" : "PRO MEMBER"}
            </span>
          </div>

          {/* Details */}
          <div className="flex-1 flex flex-col justify-center gap-2">
            <h2 className="font-display text-4xl md:text-5xl text-white uppercase tracking-wider">{profile.name}</h2>
            <p className="font-sans text-xs text-neutral-400 flex items-center justify-center md:justify-start gap-1">
              <MapPin size={12} className="text-brand-pink" />
              <span>Member since {profile.joinDate} • {profile.studio}</span>
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-4">
              <button 
                onClick={() => setEditModalOpen(true)}
                className="golden-gradient-bg text-black font-condensed text-xs font-bold uppercase tracking-wider py-2 px-5 rounded-lg active:scale-95 duration-200 transition-all flex items-center gap-1.5"
              >
                <Edit3 size={13} />
                <span>Edit Profile</span>
              </button>
              
              <button 
                onClick={() => alert(`Active Plan Details:\nType: ${profile.elitePlan ? "Cult Pass Elite" : "Cult Pass Pro"}\nStatus: Active Passport Tier\nDuration: Billed Annually`)}
                className="bg-neutral-800 text-neutral-200 border border-white/10 hover:bg-neutral-700 font-condensed text-xs font-bold uppercase tracking-wider py-2 px-5 rounded-lg transition-colors"
              >
                View active plan
              </button>

              <button 
                onClick={handleQuickAddCalories}
                className="bg-brand-pink/15 text-brand-pink border border-brand-pink/30 hover:bg-brand-pink/25 font-condensed text-xs font-bold uppercase tracking-wider py-2 px-5 rounded-lg transition-colors flex items-center gap-1"
                title="Quick session log to boost stats"
              >
                <span>➕ Log Session</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Flame Counter Cal */}
          <div className="glass-card p-5 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute right-[-14px] top-[-14px] text-neutral-800/10 group-hover:text-brand-pink/10 group-hover:scale-110 duration-500 transition-all">
              <Flame size={120} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Flame size={18} className="text-brand-pink" />
              <span className="font-condensed text-xs font-bold text-neutral-400 uppercase tracking-widest">Calories burnt</span>
            </div>
            <div>
              <h3 className="font-display text-4xl text-brand-pink">
                {(profile.caloriesBurnt / 1000).toFixed(1)}k
              </h3>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-wider">Total Kcal Tracked</p>
            </div>
          </div>

          {/* Dumbbell Counter */}
          <div className="glass-card p-5 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute right-[-14px] top-[-14px] text-neutral-800/10 group-hover:text-brand-yellow/10 group-hover:scale-110 duration-500 transition-all">
              <Dumbbell size={120} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell size={18} className="text-brand-yellow" />
              <span className="font-condensed text-xs font-bold text-neutral-400 uppercase tracking-widest">Workouts Done</span>
            </div>
            <div>
              <h3 className="font-display text-4xl text-brand-yellow">
                {profile.workoutsDone}
              </h3>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-wider">Completed events</p>
            </div>
          </div>

          {/* Active Hours Active */}
          <div className="glass-card p-5 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute right-[-14px] top-[-14px] text-neutral-800/10 group-hover:text-brand-blue/10 group-hover:scale-110 duration-500 transition-all">
              <Timer size={120} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Timer size={18} className="text-brand-blue" />
              <span className="font-condensed text-xs font-bold text-neutral-400 uppercase tracking-widest">Hours Active</span>
            </div>
            <div>
              <h3 className="font-display text-4xl text-brand-blue">
                {profile.hoursActive}
              </h3>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-wider">Tracked active hours</p>
            </div>
          </div>

          {/* Local Ranking */}
          <div className="glass-card p-5 flex flex-col justify-between relative overflow-hidden group border-brand-yellow/10 bg-brand-yellow/[0.01]">
            <div className="absolute right-[-14px] top-[-14px] text-neutral-800/10 group-hover:text-brand-green/10 group-hover:scale-110 duration-500 transition-all">
              <Trophy size={120} />
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={18} className="text-brand-green" />
              <span className="font-condensed text-xs font-bold text-neutral-400 uppercase tracking-widest">Local Ranking</span>
            </div>
            <div>
              <h3 className="font-display text-4xl text-brand-green">
                {profile.localRank}
              </h3>
              <p className="font-sans text-[10px] text-neutral-500 uppercase tracking-wider">Global Leaderboard Tier</p>
            </div>
          </div>

        </div>
      </section>

      {/* Grid Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand upcoming list */}
        <section className="lg:col-span-8 bg-neutral-900/10 p-5 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-2xl tracking-widest text-[#e2e2e2] uppercase">Upcoming Reservations</h3>
            <span className="text-xs font-sans text-neutral-500 font-semibold uppercase">
              🔥 Streak: 12 days
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {scheduledClasses.map((cl) => (
              <div 
                key={cl.id} 
                className={`p-4 rounded-xl border transition-all duration-300 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 ${
                  cl.booked 
                    ? "border-brand-yellow/20 bg-brand-yellow/[0.02]" 
                    : "border-white/5 bg-neutral-900/20"
                }`}
              >
                {/* Details layout */}
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center border text-center shrink-0 ${
                    cl.booked ? "bg-brand-yellow/10 border-brand-yellow/30" : "bg-neutral-800 border-white/5"
                  }`}>
                    <span className={`font-condensed text-[10px] font-bold leading-none ${cl.booked ? "text-brand-yellow" : "text-neutral-400"}`}>
                      {cl.day}
                    </span>
                    <span className="font-display text-xl text-white leading-none mt-1">
                      {cl.dateStr}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-condensed text-base font-bold text-white uppercase tracking-wider">{cl.title}</h4>
                    <p className="font-sans text-xs text-neutral-400 flex items-center gap-1.5 mt-1">
                      <Clock size={12} className="text-brand-yellow" />
                      <span>{cl.timeStr} • {cl.room}</span>
                    </p>
                  </div>
                </div>

                {/* Trainer avatar checklist button */}
                <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                  <div className="flex items-center gap-2">
                    <img 
                      referrerPolicy="no-referrer"
                      src={cl.trainerAvatar} 
                      alt={cl.trainerName} 
                      className="w-7 h-7 rounded-full object-cover border border-white/10"
                    />
                    <div className="text-left font-sans">
                      <p className="text-[10px] text-neutral-500 leading-none">Trainer</p>
                      <p className="text-xs text-neutral-300 font-medium">{cl.trainerName}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => onToggleBooking(cl.id)}
                    className={`font-condensed text-[10px] font-bold uppercase tracking-widest py-1.5 px-4 rounded transition-all ${
                      cl.booked 
                        ? "golden-gradient-bg text-black hover:scale-95" 
                        : "bg-transparent border border-white/10 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {cl.booked ? "Booked (Cancel)" : "Reserve Slot"}
                  </button>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Right Hand recent completed list */}
        <section className="lg:col-span-4 bg-neutral-900/10 p-5 rounded-2xl border border-white/5">
          <h3 className="font-display text-2xl tracking-widest text-[#e2e2e2] uppercase mb-6">Recent Activity Log</h3>
          
          <div className="flex flex-col divide-y divide-white/5">
            {activityLogs.map((log) => (
              <div key={log.id} className="py-4 first:pt-0 last:pb-0 flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-brand-green/10 flex items-center justify-center text-brand-green border border-brand-green/20 shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div className="text-left">
                    <h5 className="font-condensed text-sm font-bold text-white uppercase tracking-wider group-hover:text-brand-green transition-colors">
                      {log.title}
                    </h5>
                    <p className="font-sans text-[10px] text-neutral-500">{log.dateStr}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-condensed text-[10px] font-bold text-brand-green uppercase tracking-wide block">
                    Completed
                  </span>
                  <span className="font-sans text-[10px] text-neutral-400">
                    ⏱ {log.durationMin} mins
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* PROFILE RE-CONFIGURATION EDIT MODAL */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="w-full max-w-md bg-brand-surface border border-white/10 rounded-2xl p-6 relative animate-fade-up">
            
            <button 
              onClick={() => setEditModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
              title="Close Editing"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-1.5 text-brand-yellow font-condensed text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={12} />
              <span>Modify Workout Profile</span>
            </div>

            <h3 className="font-display text-2xl text-white uppercase tracking-wide mb-6">
              EDIT TRAINING PROFILE
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-sans text-neutral-400 uppercase tracking-widest mb-1">
                  Full Athlete Name
                </label>
                <input 
                  type="text" 
                  required
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full bg-neutral-900 text-white rounded p-2 text-xs font-sans border border-white/10 focus:border-brand-yellow focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-sans text-neutral-400 uppercase tracking-widest mb-1">
                  Home Studio Location
                </label>
                <input 
                  type="text" 
                  required
                  value={editedStudio}
                  onChange={(e) => setEditedStudio(e.target.value)}
                  className="w-full bg-neutral-900 text-white rounded p-2 text-xs font-sans border border-white/10 focus:border-brand-yellow focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-sans text-neutral-400 uppercase tracking-widest mb-1">
                    Completed Workouts
                  </label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    value={editedWorkouts}
                    onChange={(e) => setEditedWorkouts(Number(e.target.value))}
                    className="w-full bg-neutral-900 text-white rounded p-2 text-xs font-sans border border-white/10 focus:border-brand-yellow focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-sans text-neutral-400 uppercase tracking-widest mb-1">
                    Kcal Burn Offset
                  </label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    value={editedCalories}
                    onChange={(e) => setEditedCalories(Number(e.target.value))}
                    className="w-full bg-neutral-900 text-white rounded p-2 text-xs font-sans border border-white/10 focus:border-brand-yellow focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setEditModalOpen(false)}
                  className="flex-1 bg-transparent border border-white/10 text-neutral-400 py-2 rounded-full font-condensed text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 golden-gradient-bg text-black py-2 rounded-full font-condensed text-xs font-bold uppercase tracking-wider"
                >
                  Save Metrics
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
