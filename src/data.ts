import { WorkoutCard, PassPlan, ScheduledClass, ActivityItem, MemberProfile } from "./types";

export const INITIAL_PROFILE: MemberProfile = {
  name: "Alex Rivers",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKSlHtSyywUi8vqI7t6KzpF9OyB5lXSEPNx19Fe-19XCaXjGJEHXWPa7NfQsJCFdMt0hVEwnYibEHCQz3g2FaCd5OV7Dp2YgP26LhFarM6jBvHaFwchd_PuaxRORYFtVu-tzCcdP3ERCcGqHE1GtYp5ZWEcGzfR5xvzgkZ8dD1DcYDxAN3cSvSTo6HeuS8cJy6mOK22OycTAUUlhW14Kj5NEhqTVlHtV_6ZYq1ISB0-lbUYGjTSUUv17nM--3TCIY_cs2BKrL7FLZj",
  joinDate: "Jan 2023",
  studio: "Los Angeles Studio",
  caloriesBurnt: 12000,
  workoutsDone: 128,
  hoursActive: 45,
  localRank: "Top 5%",
  elitePlan: true
};

export const WORKOUTS_CATALOG: WorkoutCard[] = [
  {
    id: "yoga-1",
    title: "Flow & Focus",
    category: "Yoga & Meditation",
    description: "Build deep structural strength, balance, and centered mental focus.",
    tagColor: "blue",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMjFfWCl0K9w_m4jSxyPUVLpGc1fpalWKp1DQ82K-HO7uWDxwtuD7P29BNbj81AORAYiBvOVs0FOf27ecqrmx56kMHYIdSpVuN5dwVmBcNorNoZHiRRsEe4-hP42IPCRJkHTJfo5YhO1aND6shAskXDRWg1p5i4JklI1Bw1FSxOA-tGMR-ux2qOJOzyKAqx9FiZ1OrxDz4BodrPGXA_DYg3cRLRpBliQxwwp270znAZBE7UtCnVqsVvusd9NamKy92KCvWOEBRDGb4",
    durationMin: 50,
    difficulty: "Intermediate"
  },
  {
    id: "boxing-1",
    title: "Rumble Strike",
    category: "Boxing Combat",
    description: "High intensity cardiorespiratory combat drills, speed, and bag rhythm.",
    tagColor: "pink",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcW7RE0vNJKYZZNlEoVg2YeHhVBEM7EXiZXYr_-D2lFQgORnlshA6jUWxpvLiTOy2XV8LqhQy17a77z30vejTvjjGirkWx1Qmz5gh3hYvf4S5gUgwq6EogCpgz9V5m4k22tZEyehdKcz7uJdAqopufpxdCn0C9CrpTE4kXi1cwoXWfs0jaISjp4v6JrsWSytoj8kbCHmlEQUuWIL7murA16Hdl6pjrzWq9xfx8D8fBCqSA-rIHHkw8Cf-_wUQvgZJ7qnTO64N-HuI9",
    durationMin: 45,
    difficulty: "Advanced"
  },
  {
    id: "hiit-1",
    title: "Burn 45",
    category: "HIIT Focus",
    description: "Maximum metabolic burn rate, compound explosive circuits in 45 min flat.",
    tagColor: "yellow",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAys9yCZupWiDVzHZQXppact9SKqRB28ynT3PJOFnNwgaM0qyL4c6qD5ZE8DYH8fTymAAARdLonGzf_Qqde37HhbEge0LUW5jpf5MgyqX_wp3BGpLNg7nJCkjAneK9PZEmju0aOSvZVAlvZ0L8r-UVK26g3vM1mk0apPHY9kBE7AI31VtcXjyvaH2YZvSLHsgM9eLmum0XjNeDTBJsTTHBdNatoOlipnIIB9QlljKzeSF0_pyJ1uQmmyy3f5BbBmTiaUfGbmunZBt3E",
    durationMin: 45,
    difficulty: "Advanced"
  },
  {
    id: "strength-1",
    title: "Iron Core",
    category: "Strength Training",
    description: "Build foundational power, barbell complexes, deadlifts, and back squads.",
    tagColor: "blue",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDutGkd160Eirmg3r8xKHSvW5jsKfneqynbaK2rTRn-fVwXTMRgXQ5h8DVir7-qcv76Gl8cPV30Uhs5V6pk1qNPSGWSBrsq_RyneHKK0rdGfmtOi7bJ8hF6JbGXvd4wetXXntpmosmygPO2i5eeE4vAhG4aWDIxTgxQLmAbAaMFvu1h9KU7mckfj3Q-SkDNaTLSa94XdLtfg_fyoKDD94mfqBVUXiTcBBIjuBepAVc8Mt7biz33gnbjoqAQiON0171li0YmYpPEXiwv",
    durationMin: 60,
    difficulty: "Intermediate"
  },
  {
    id: "dance-1",
    title: "Rhythm X",
    category: "Dance Fitness",
    description: "High-octane choreography fusion of Bollywood, Zumba, and street cardio.",
    tagColor: "pink",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyxYxcHrBB2I9uPhMOFI6WEXEC0xmqzKVNpvilbCkYwEhl1lTctKLXFiy-QvtPOrXxaznKUSyBydl9EEOq6hS5aoZX77XOx3nsWM51PtZGr5d03zMgF-qcRRwWDWykrPECJuxO9AqVqAjWKos88bEGS4UslzCdbDTQpo_56S5hbudVxpiHIr6pU6cxG6p-CjuLyPzIItT4lZhpAOW4g2AEnGVT2exiKjBETmTXP8BRDZp8wzlOjoc2cytH8P1N7dG8eofPee8-B71p",
    durationMin: 50,
    difficulty: "Beginner"
  },
  {
    id: "hrx-1",
    title: "HRX Workout",
    category: "Functional Training",
    description: "Ultimate full-body dynamic posture alignment, kettlebells and agility.",
    tagColor: "yellow",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCELy0je340Fni135ep4UrhLMQugG3fEjuu9yJTX1BqlKQgogSMy330mnn7Awe4UaId5LcWTpmChLYsRkzbLtUOxE3DeraF7Z12ZXaJH4jqZjqqscj0rQKVw2MzmKDpPa_zkcKvMMpGtTvfv8vWcI5VqY0dxABN7plWmRcZRR4rPjeWAemTJ_8hIszw2C5uGTmQe-TmMWZAMZeKYVUVZ9HVL_hCUlE3vZL05o9V93ftTxXLUjU9d0vIBddzQ6pRcFXmfoB2EesAC50P",
    durationMin: 45,
    difficulty: "Intermediate"
  }
];

export const PLANS_CATALOG: PassPlan[] = [
  {
    id: "elite",
    name: "CULT ELITE",
    tagline: "Unlimited access to all centers, gyms, and premium facilities across the city.",
    priceMonthly: 1890,
    priceAnnualMonthly: 1490,
    features: [
      "All Centers Access",
      "At-home workouts (Interactive Live)",
      "Pro-coach support & guidance",
      "Unlimited group gym sessions",
      "Priority center bookings"
    ],
    popular: true
  },
  {
    id: "pro",
    name: "CULT PRO",
    tagline: "Access to premium gyms & live home workouts.",
    priceMonthly: 1290,
    priceAnnualMonthly: 990,
    features: [
      "Select premium gyms access",
      "At-home workouts (Predefined schedule)",
      "Basic trainer interaction tracker",
      "Up to 12 monthly session reservations"
    ]
  }
];

export const DEFAULT_CLASSES: ScheduledClass[] = [
  {
    id: "class-1",
    title: "Boxing / HIIT Strike",
    category: "Boxing Combat",
    day: "TOM",
    dateStr: "06",
    timeStr: "6:00 AM - 7:00 AM",
    trainerName: "Coach Dave",
    trainerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbTiNxobqOJizcx-CKLCBZBmceRN9ukrkZOmXzExDYMC7TzZpkyS7Cccpc8otNTvi1oiz_qFM8LZgRup8ir-HH4ZEed_v_Uub1NtxrDb2C1o_dSPgqSEuwsUprnAbSlT7MIMJK4ojhFdtQn5Nymi_CaMxW4d_PBMEr8JVgRlfTwI_USZEk12TKmWMVK5thjK_6YTx4HXn_M5frrs6ukud-VI3SN3ZcDSarcHOHEI1c5ahoJ6Q0yZq7bPfwjXLXN6Eo6kOVplmANa8R",
    room: "Studio 2",
    booked: true
  },
  {
    id: "class-2",
    title: "Strength & Core Alignment",
    category: "Strength Training",
    day: "THU",
    dateStr: "08",
    timeStr: "5:30 PM - 6:30 PM",
    trainerName: "Coach Marcus",
    trainerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQs7FH5a65-LWJ7-k46gAoRXQlYSQPCG5gN-kr_jkA-pyjv6qEVErLyvoqdDGop5Mbcyw2RNc--ROkG05q0WTuqIsixlwfiEk5e9VkPoNAmgIOKvtFsFnu9tzI_Bm9fmkC1sagY9oAkxYbavrj-oS6e7MNdCJi1WcO0sG_N1RwmlrveJI1irnK6Oor2MIwx8t3xjKet03QmgLWdmKjIsyNBfPfJS64zQ7O18lWAcpIsTRTNRAWgPtjMlItTi33ZrErCPf6ZAYb6_lr",
    room: "Olympic Annex",
    booked: false
  },
  {
    id: "class-3",
    title: "Vinyasa Flow & Breath",
    category: "Yoga & Meditation",
    day: "SAT",
    dateStr: "10",
    timeStr: "8:00 AM - 9:00 AM",
    trainerName: "Coach Marcus",
    trainerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQs7FH5a65-LWJ7-k46gAoRXQlYSQPCG5gN-kr_jkA-pyjv6qEVErLyvoqdDGop5Mbcyw2RNc--ROkG05q0WTuqIsixlwfiEk5e9VkPoNAmgIOKvtFsFnu9tzI_Bm9fmkC1sagY9oAkxYbavrj-oS6e7MNdCJi1WcO0sG_N1RwmlrveJI1irnK6Oor2MIwx8t3xjKet03QmgLWdmKjIsyNBfPfJS64zQ7O18lWAcpIsTRTNRAWgPtjMlItTi33ZrErCPf6ZAYb6_lr",
    room: "Breathe Loft",
    booked: false
  }
];

export const ACTIVITY_LOG_HISTORY: ActivityItem[] = [
  {
    id: "act-1",
    title: "Yoga Flow Meditation",
    category: "Yoga & Meditation",
    dateStr: "Yesterday, 7:00 AM",
    durationMin: 45,
    status: "Completed"
  },
  {
    id: "act-2",
    title: "Metcon Power Circuit",
    category: "Functional Training",
    dateStr: "Oct 02, 6:00 PM",
    durationMin: 60,
    status: "Completed"
  },
  {
    id: "act-3",
    title: "Spin & Sweat Fatburn",
    category: "HIIT Focus",
    dateStr: "Sep 30, 8:00 AM",
    durationMin: 45,
    status: "Completed"
  },
  {
    id: "act-4",
    title: "Rumble Punch & Cardio",
    category: "Boxing Combat",
    dateStr: "Sep 28, 5:30 PM",
    durationMin: 45,
    status: "Completed"
  }
];
