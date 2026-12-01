import {
  Bot,
  Dumbbell,
  HeartPulse,
  LayoutDashboard,
  Salad,
  ShoppingBasket,
  Users,
} from "lucide-react";

export const navItems = [
  { title: "Dashboard", to: "/", icon: LayoutDashboard, blurb: "Your day at a glance" },
  { title: "Healthcare", to: "/healthcare", icon: HeartPulse, blurb: "Appointments and medication" },
  { title: "Diet", to: "/diet", icon: Salad, blurb: "Meals and water intake" },
  { title: "Fitness", to: "/fitness", icon: Dumbbell, blurb: "Activity and exercise" },
  { title: "Shopping", to: "/shopping", icon: ShoppingBasket, blurb: "Grocery checklist" },
  { title: "Family", to: "/family", icon: Users, blurb: "Household tasks and schedules" },
  { title: "AI Assistant", to: "/assistant", icon: Bot, blurb: "Ask about organising your day" },
] as const;
