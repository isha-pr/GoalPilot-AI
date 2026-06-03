// Roadmap mock data

export const roadmapPhases = [
  {
    id: 1,
    phase: "Foundation",
    duration: "Weeks 1-4",
    status: "Completed",
    progress: 100,
    milestones: [
      { id: "m1", title: "Complete DSA Module 1 & 2", status: "done", week: 1 },
      { id: "m2", title: "SQL Fundamentals Assessment", status: "done", week: 2 },
      { id: "m3", title: "JavaScript Proficiency Test", status: "done", week: 3 },
      { id: "m4", title: "First Project Submission", status: "done", week: 4 },
    ],
  },
  {
    id: 2,
    phase: "Skill Building",
    duration: "Weeks 5-10",
    status: "In Progress",
    progress: 60,
    milestones: [
      { id: "m5", title: "DSA: Trees & Graphs", status: "done", week: 5 },
      { id: "m6", title: "Web Dev: React Fundamentals", status: "done", week: 6 },
      { id: "m7", title: "System Design Basics", status: "in-progress", week: 7 },
      { id: "m8", title: "Communication Assessment Round 1", status: "in-progress", week: 8 },
      { id: "m9", title: "Database Design Module", status: "upcoming", week: 9 },
      { id: "m10", title: "Advanced DSA: DP & Graphs", status: "upcoming", week: 10 },
    ],
  },
  {
    id: 3,
    phase: "Interview Prep",
    duration: "Weeks 11-16",
    status: "Upcoming",
    progress: 0,
    milestones: [
      { id: "m11", title: "Mock Technical Interview — Round 1", status: "upcoming", week: 11 },
      { id: "m12", title: "System Design Deep Dive", status: "upcoming", week: 12 },
      { id: "m13", title: "Mock HR Interview", status: "upcoming", week: 13 },
      { id: "m14", title: "Company-Specific Prep: Product", status: "upcoming", week: 14 },
      { id: "m15", title: "Full Mock Interview (All Rounds)", status: "upcoming", week: 15 },
      { id: "m16", title: "Final Readiness Assessment", status: "upcoming", week: 16 },
    ],
  },
  {
    id: 4,
    phase: "Placement Season",
    duration: "Weeks 17-20",
    status: "Upcoming",
    progress: 0,
    milestones: [
      { id: "m17", title: "Resume Review & Optimization", status: "upcoming", week: 17 },
      { id: "m18", title: "Application Phase", status: "upcoming", week: 18 },
      { id: "m19", title: "Interview Season", status: "upcoming", week: 19 },
      { id: "m20", title: "Placement Outcome", status: "upcoming", week: 20 },
    ],
  },
];

export const aiRoadmapUpdates = [
  {
    id: 1,
    message: "System Design moved to Priority 1 because your readiness in this domain (42%) is below the threshold for product companies.",
    timestamp: "3 days ago",
    type: "priority-change",
  },
  {
    id: 2,
    message: "Communication assessment added to Week 8 based on your interview feedback from Infosys round.",
    timestamp: "1 week ago",
    type: "addition",
  },
  {
    id: 3,
    message: "Your DSA proficiency is above average. Advanced DP module moved to Week 10 to create time for weaker areas.",
    timestamp: "2 weeks ago",
    type: "reorder",
  },
];

export const weeklyGoals = [
  { week: "This Week", goals: ["Complete System Design Module 1", "Solve 15 LeetCode Medium", "Communication Assessment Round 2"], done: [false, false, false] },
  { week: "Next Week", goals: ["System Design: Distributed Systems", "Database Optimization Module", "Mock Interview Booking"], done: [false, false, false] },
];
