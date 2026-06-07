export interface WorkoutCard {
  id: string;
  title: string;
  category: string;
  description: string;
  tagColor: "yellow" | "blue" | "pink" | "green";
  image: string;
  durationMin: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface PassPlan {
  id: string;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceAnnualMonthly: number;
  features: string[];
  popular?: boolean;
}

export interface ScheduledClass {
  id: string;
  title: string;
  category: string;
  day: string;
  dateStr: string;
  timeStr: string;
  trainerName: string;
  trainerAvatar: string;
  room: string;
  booked: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  dateStr: string;
  durationMin: number;
  status: "Completed" | "Missed";
}

export interface MemberProfile {
  name: string;
  avatar: string;
  bannerImg?: string;
  joinDate: string;
  studio: string;
  caloriesBurnt: number;
  workoutsDone: number;
  hoursActive: number;
  localRank: string;
  elitePlan: boolean;
}
