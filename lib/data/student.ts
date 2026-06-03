// Mock student data for GoalPilot AI

export const studentProfile = {
  id: "stu_001",
  name: "Arjun Sharma",
  email: "arjun.sharma@bits.edu",
  avatar: null,
  department: "Computer Science Engineering",
  branch: "CSE",
  year: 3,
  college: "BITS Pilani",
  cgpa: 8.4,
  targetRole: "Software Engineer (Product)",
  targetCompanies: ["Google", "Microsoft", "Atlassian"],
  onboardedAt: "2025-08-01",
  lastActive: "2026-06-03",
};

export const readinessData = {
  overall: 68,
  previousWeek: 64,
  placementProbability: {
    service: 92,
    product: 58,
    startup: 76,
  },
  timelineRisk: "Medium",
  weeklyProgress: 4,
  breakdown: {
    dsa: 72,
    programming: 80,
    webDev: 65,
    databases: 58,
    aptitude: 74,
    communication: 55,
    systemDesign: 42,
    projects: 68,
  },
  strengths: ["DSA Fundamentals", "Python Programming", "SQL Basics", "Aptitude"],
  weaknesses: ["System Design", "Communication", "Advanced Databases", "OS Concepts"],
};

export const weeklyProgressData = [
  { week: "Week 1", score: 52, tasks: 8 },
  { week: "Week 2", score: 55, tasks: 12 },
  { week: "Week 3", score: 58, tasks: 10 },
  { week: "Week 4", score: 60, tasks: 15 },
  { week: "Week 5", score: 62, tasks: 11 },
  { week: "Week 6", score: 64, tasks: 14 },
  { week: "Week 7", score: 66, tasks: 13 },
  { week: "Week 8", score: 68, tasks: 16 },
];

export const aiCoachInsights = [
  {
    id: 1,
    type: "progress",
    message: "Your readiness increased by 4 points this week. Keep the momentum going!",
    icon: "trending-up",
    color: "green",
  },
  {
    id: 2,
    type: "action",
    message: "Completing System Design fundamentals will increase your readiness by 7 points.",
    icon: "target",
    color: "orange",
  },
  {
    id: 3,
    type: "warning",
    message: "You are 3 weeks behind your target timeline for product company readiness.",
    icon: "clock",
    color: "red",
  },
  {
    id: 4,
    type: "suggestion",
    message: "Your DSA score qualifies you for 12 additional companies. Review your profile.",
    icon: "sparkles",
    color: "blue",
  },
  {
    id: 5,
    type: "milestone",
    message: "You're 2 tasks away from completing the 'Web Development' milestone.",
    icon: "flag",
    color: "purple",
  },
];

export const activityFeed = [
  { id: 1, action: "Completed DSA Assessment — Module 4", time: "2 hours ago", type: "assessment", score: 84 },
  { id: 2, action: "Submitted Project: Task Manager App", time: "Yesterday", type: "project", score: 71 },
  { id: 3, action: "Interview logged: Infosys Power Programmer", time: "2 days ago", type: "interview", result: "Cleared" },
  { id: 4, action: "Roadmap updated by AI — System Design moved to Priority 1", time: "3 days ago", type: "ai", score: null },
  { id: 5, action: "Completed Aptitude Assessment", time: "4 days ago", type: "assessment", score: 74 },
  { id: 6, action: "Certificate earned: JavaScript Fundamentals", time: "1 week ago", type: "certificate", score: null },
];

export const upcomingTasks = [
  { id: 1, title: "System Design: Load Balancing & Caching", due: "Tomorrow", priority: "Critical", domain: "System Design" },
  { id: 2, title: "LeetCode — 15 Medium Problems", due: "In 2 days", priority: "High", domain: "DSA" },
  { id: 3, title: "Communication Assessment — Round 2", due: "In 3 days", priority: "High", domain: "Communication" },
  { id: 4, title: "Database Optimization Module", due: "This week", priority: "Medium", domain: "Databases" },
  { id: 5, title: "Mock Interview — Technical Round", due: "Next week", priority: "Medium", domain: "Interview Prep" },
];

export const achievements = [
  { id: 1, title: "DSA: Above Average", description: "Scored 70+ in all DSA assessments", earned: true, date: "2026-05-15" },
  { id: 2, title: "First Interview Logged", description: "Logged your first interview outcome", earned: true, date: "2026-04-20" },
  { id: 3, title: "2 Projects Evaluated", description: "Submitted and evaluated 2 projects", earned: true, date: "2026-05-28" },
  { id: 4, title: "Consistent Learner", description: "Active for 30 consecutive days", earned: false, date: null },
  { id: 5, title: "Placement Ready", description: "Achieve overall readiness score of 80+", earned: false, date: null },
  { id: 6, title: "Full Stack", description: "Score 70+ in Web Dev + Databases", earned: false, date: null },
];

export const certificates = [
  { id: 1, title: "JavaScript Fundamentals", issuer: "GoalPilot AI", date: "2026-05-25", score: 88 },
  { id: 2, title: "DSA Proficiency — Level 2", issuer: "GoalPilot AI", date: "2026-05-10", score: 76 },
  { id: 3, title: "SQL & Databases Basics", issuer: "GoalPilot AI", date: "2026-04-18", score: 72 },
];

export const radarData = [
  { subject: "DSA", score: 72, fullMark: 100 },
  { subject: "Programming", score: 80, fullMark: 100 },
  { subject: "Web Dev", score: 65, fullMark: 100 },
  { subject: "Databases", score: 58, fullMark: 100 },
  { subject: "Aptitude", score: 74, fullMark: 100 },
  { subject: "Communication", score: 55, fullMark: 100 },
];
