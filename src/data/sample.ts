// All content in this file is fictional sample data for the first version of OneHome.
// Nothing here is real personal, patient or medical information.

export const sampleUser = { name: "Aarav", fullName: "Aarav Sharma", initials: "AS" };

export const appointments = [
  { id: "a1", title: "General check-up", who: "Dr. Sample (General Physician)", when: "Today · 10:30 AM", place: "Sample City Clinic", kind: "Health", status: "upcoming" },
  { id: "a2", title: "Dental cleaning", who: "Dr. Example (Dentist)", when: "Thu · 4:00 PM", place: "Example Dental Care", kind: "Health", status: "upcoming" },
  { id: "a3", title: "Eye test", who: "Dr. Demo (Optometrist)", when: "Mon · 11:15 AM", place: "Demo Vision Centre", kind: "Health", status: "upcoming" },
  { id: "a4", title: "Annual blood test", who: "Sample Diagnostics Lab", when: "Last month", place: "Sample Diagnostics Lab", kind: "Health", status: "past" },
  { id: "a5", title: "Physiotherapy session", who: "Dr. Placeholder (Physiotherapist)", when: "2 weeks ago", place: "Demo Wellness Studio", kind: "Health", status: "past" },
] as const;

export const dashboardAppointments = [
  { id: "d1", title: "General check-up", detail: "Sample City Clinic", when: "10:30 AM", day: "Today", area: "Healthcare" },
  { id: "d2", title: "Parent–teacher meeting", detail: "Sample Public School", when: "3:00 PM", day: "Today", area: "Family" },
  { id: "d3", title: "Yoga class", detail: "Demo Wellness Studio", when: "6:30 AM", day: "Tomorrow", area: "Fitness" },
  { id: "d4", title: "Dental cleaning", detail: "Example Dental Care", when: "4:00 PM", day: "Thu", area: "Healthcare" },
];

export const reminders = [
  { id: "r1", text: "Take Vitamin D (sample) after breakfast", time: "8:30 AM", area: "Healthcare" },
  { id: "r2", text: "Drink water — 3 glasses to go", time: "Every 2 hours", area: "Diet" },
  { id: "r3", text: "Pay electricity bill", time: "Before Friday", area: "Family" },
  { id: "r4", text: "Evening walk, 30 minutes", time: "6:00 PM", area: "Fitness" },
];

export const pendingTasks = [
  { id: "t1", text: "Buy vegetables and milk", area: "Shopping", done: false },
  { id: "t2", text: "Submit assignment draft", area: "Personal", done: false },
  { id: "t3", text: "Book cab for weekend trip", area: "Family", done: false },
  { id: "t4", text: "Plan meals for tomorrow", area: "Diet", done: true },
  { id: "t5", text: "Water the balcony plants", area: "Family", done: false },
];

export const weeklyTasksDone = [
  { label: "Mon", value: 5 },
  { label: "Tue", value: 7 },
  { label: "Wed", value: 4 },
  { label: "Thu", value: 8 },
  { label: "Fri", value: 6 },
  { label: "Sat", value: 3 },
  { label: "Sun", value: 2 },
];

export const medications = [
  { id: "m1", name: "Vitamin D (sample)", dose: "1 tablet", time: "8:30 AM", note: "After breakfast", taken: true },
  { id: "m2", name: "Sample Medicine A", dose: "1 tablet", time: "2:00 PM", note: "After lunch", taken: false },
  { id: "m3", name: "Sample Medicine B", dose: "5 ml", time: "9:00 PM", note: "Before bed", taken: false },
];

export const meals = [
  { id: "meal1", slot: "Breakfast", time: "8:00 AM", dish: "Vegetable poha with curd", kcal: 320, done: true },
  { id: "meal2", slot: "Lunch", time: "1:00 PM", dish: "Dal, brown rice and mixed salad", kcal: 540, done: true },
  { id: "meal3", slot: "Snack", time: "4:30 PM", dish: "Fruit bowl and roasted nuts", kcal: 180, done: false },
  { id: "meal4", slot: "Dinner", time: "8:00 PM", dish: "Paneer wrap with soup", kcal: 460, done: false },
];

export const nutrition = [
  { label: "Carbohydrates", value: 52 },
  { label: "Protein", value: 24 },
  { label: "Fats", value: 24 },
];

export const waterGoal = 8;
export const waterStart = 5;

export const weeklyWater = [
  { label: "Mon", value: 7 },
  { label: "Tue", value: 8 },
  { label: "Wed", value: 6 },
  { label: "Thu", value: 8 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 7 },
  { label: "Sun", value: 5 },
];

export const fitness = { steps: 6240, stepGoal: 10000, activeMinutes: 42, minuteGoal: 60, calories: 310 };

export const weeklySteps = [
  { label: "Mon", value: 8200 },
  { label: "Tue", value: 9400 },
  { label: "Wed", value: 5100 },
  { label: "Thu", value: 10300 },
  { label: "Fri", value: 7600 },
  { label: "Sat", value: 11200 },
  { label: "Sun", value: 6240 },
];

export const exercises = [
  { id: "e1", name: "Morning stretch", detail: "10 min · Flexibility", done: true },
  { id: "e2", name: "Brisk walk", detail: "30 min · Cardio", done: true },
  { id: "e3", name: "Bodyweight squats", detail: "3 sets × 12 · Strength", done: false },
  { id: "e4", name: "Plank hold", detail: "3 × 40 sec · Core", done: false },
];

export const shoppingItems = [
  { id: "s1", name: "Milk (1 litre)", category: "Dairy", done: true },
  { id: "s2", name: "Curd", category: "Dairy", done: false },
  { id: "s3", name: "Tomatoes (1 kg)", category: "Vegetables & Fruit", done: false },
  { id: "s4", name: "Spinach", category: "Vegetables & Fruit", done: false },
  { id: "s5", name: "Bananas", category: "Vegetables & Fruit", done: true },
  { id: "s6", name: "Brown rice (2 kg)", category: "Pantry", done: false },
  { id: "s7", name: "Whole wheat flour", category: "Pantry", done: false },
  { id: "s8", name: "Dish soap", category: "Household", done: false },
  { id: "s9", name: "Notebook and pens", category: "Other", done: false },
];

export const shoppingCategories = ["Vegetables & Fruit", "Dairy", "Pantry", "Household", "Other"] as const;

export const familyMembers = [
  { id: "f1", name: "Aarav", role: "You", initials: "AS" },
  { id: "f2", name: "Priya", role: "Partner", initials: "PS" },
  { id: "f3", name: "Rohan", role: "Son", initials: "RS" },
  { id: "f4", name: "Meera", role: "Daughter", initials: "MS" },
];

export const householdTasks = [
  { id: "h1", text: "Take out the recycling", who: "Rohan", due: "Today", done: false },
  { id: "h2", text: "Laundry — school uniforms", who: "Priya", due: "Today", done: true },
  { id: "h3", text: "Pay electricity bill", who: "Aarav", due: "Fri", done: false },
  { id: "h4", text: "Tidy the study table", who: "Meera", due: "Tomorrow", done: false },
  { id: "h5", text: "Refill drinking water cans", who: "Aarav", due: "Sat", done: false },
];

export const familySchedule = [
  { day: "Mon", events: [{ time: "4:00 PM", title: "Rohan — football practice" }, { time: "7:30 PM", title: "Family dinner" }] },
  { day: "Tue", events: [{ time: "5:00 PM", title: "Meera — music class" }] },
  { day: "Wed", events: [{ time: "3:00 PM", title: "Parent–teacher meeting" }, { time: "6:00 PM", title: "Grocery run" }] },
  { day: "Thu", events: [{ time: "4:00 PM", title: "Aarav — dental cleaning" }] },
  { day: "Fri", events: [{ time: "8:00 PM", title: "Movie night" }] },
  { day: "Sat", events: [{ time: "10:00 AM", title: "House cleaning together" }, { time: "5:00 PM", title: "Visit grandparents" }] },
  { day: "Sun", events: [{ time: "9:00 AM", title: "Weekly planning" }] },
];

export const assistantSuggestions = [
  "Help me plan my morning routine",
  "How can I organise this week's meals?",
  "Suggest a simple way to split household chores",
  "How do I fit exercise into a busy day?",
];

export const assistantReplies: { match: RegExp; reply: string }[] = [
  { match: /morning|routine|wake/i, reply: "A simple morning plan: 1) a glass of water, 2) ten minutes of stretching, 3) breakfast, 4) a quick look at today's appointments and top three tasks on your Dashboard." },
  { match: /meal|diet|food|eat|cook/i, reply: "Try planning meals once a week: pick four or five dishes, add the ingredients to your Shopping list, and fill the Diet planner a day ahead so there's no last-minute decision." },
  { match: /chore|family|household|kids/i, reply: "Give each family member two or three small recurring tasks, set a due day, and review them together on Sunday. The Family section keeps everyone's list in one place." },
  { match: /exercise|fitness|workout|walk|gym/i, reply: "Short blocks work well on busy days: a 10-minute stretch in the morning, a 20-minute walk at lunch, and a few strength moves in the evening. Tick them off in Fitness as you go." },
  { match: /shop|grocery|buy/i, reply: "Group your list by aisle — vegetables, dairy, pantry, household — so one trip covers everything. The Shopping section already sorts items this way." },
  { match: /doctor|medicine|medication|health|appointment|sick|pain/i, reply: "I can only help with organising — for example keeping appointments and medication times in the Healthcare section. I can't give medical advice; please speak to a qualified professional for that." },
];

export const assistantFallback =
  "Here's a general tip: write down your top three priorities for today, block time for each, and keep everything else on a 'later' list. Once the assistant is connected, answers will be tailored to your question.";
