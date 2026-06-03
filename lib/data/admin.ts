// Admin mock data

export const adminStats = {
  totalStudents: 1248,
  placementReady: 342,
  atRisk: 187,
  averageReadiness: 61,
  weeklyChange: {
    totalStudents: 12,
    placementReady: 28,
    atRisk: -15,
    averageReadiness: 2.4,
  },
};

export const departmentData = [
  { dept: "CSE", students: 420, avgReadiness: 68, placementReady: 142, atRisk: 48, assessmentCompletion: 82, placementProbability: 74 },
  { dept: "AIML", students: 180, avgReadiness: 72, placementReady: 76, atRisk: 22, assessmentCompletion: 88, placementProbability: 79 },
  { dept: "IT", students: 320, avgReadiness: 59, placementReady: 88, atRisk: 65, assessmentCompletion: 74, placementProbability: 65 },
  { dept: "ECE", students: 328, avgReadiness: 54, placementReady: 36, atRisk: 52, assessmentCompletion: 68, placementProbability: 58 },
];

export const readinessDistribution = [
  { range: "0-20", count: 42 },
  { range: "21-40", count: 98 },
  { range: "41-60", count: 312 },
  { range: "61-80", count: 456 },
  { range: "81-100", count: 340 },
];

export const studentMonitoringData = [
  { id: "stu_001", name: "Arjun Sharma", dept: "CSE", year: 3, readiness: 68, risk: "Medium", blocker: "System Design", lastActive: "2026-06-03", status: "Active" },
  { id: "stu_002", name: "Priya Nair", dept: "AIML", year: 3, readiness: 82, risk: "Low", blocker: "Communication", lastActive: "2026-06-02", status: "Active" },
  { id: "stu_003", name: "Rahul Verma", dept: "IT", year: 4, readiness: 34, risk: "High", blocker: "DSA Basics", lastActive: "2026-05-28", status: "At Risk" },
  { id: "stu_004", name: "Sneha Patel", dept: "CSE", year: 3, readiness: 78, risk: "Low", blocker: "Database Design", lastActive: "2026-06-03", status: "Active" },
  { id: "stu_005", name: "Karthik Reddy", dept: "ECE", year: 4, readiness: 28, risk: "High", blocker: "Programming Basics", lastActive: "2026-05-20", status: "At Risk" },
  { id: "stu_006", name: "Ananya Krishnan", dept: "AIML", year: 3, readiness: 88, risk: "Low", blocker: "None", lastActive: "2026-06-03", status: "Ready" },
  { id: "stu_007", name: "Vikram Singh", dept: "IT", year: 3, readiness: 52, risk: "Medium", blocker: "Web Development", lastActive: "2026-06-01", status: "Active" },
  { id: "stu_008", name: "Divya Menon", dept: "CSE", year: 4, readiness: 91, risk: "Low", blocker: "None", lastActive: "2026-06-03", status: "Ready" },
  { id: "stu_009", name: "Rohan Gupta", dept: "IT", year: 3, readiness: 41, risk: "High", blocker: "DSA & Aptitude", lastActive: "2026-05-25", status: "At Risk" },
  { id: "stu_010", name: "Meera Iyer", dept: "ECE", year: 4, readiness: 63, risk: "Medium", blocker: "System Design", lastActive: "2026-06-02", status: "Active" },
  { id: "stu_011", name: "Aditya Kumar", dept: "CSE", year: 3, readiness: 76, risk: "Low", blocker: "Communication", lastActive: "2026-06-03", status: "Active" },
  { id: "stu_012", name: "Kavya Sharma", dept: "AIML", year: 3, readiness: 70, risk: "Medium", blocker: "Databases", lastActive: "2026-06-01", status: "Active" },
];

export const trendData = [
  { month: "Jan", cse: 52, aiml: 55, it: 44, ece: 40 },
  { month: "Feb", cse: 55, aiml: 58, it: 46, ece: 42 },
  { month: "Mar", cse: 58, aiml: 61, it: 49, ece: 44 },
  { month: "Apr", cse: 62, aiml: 65, it: 53, ece: 47 },
  { month: "May", cse: 65, aiml: 69, it: 56, ece: 50 },
  { month: "Jun", cse: 68, aiml: 72, it: 59, ece: 54 },
];

export const atRiskAlerts = [
  { student: "Rahul Verma", dept: "IT", issue: "No activity in 6 days, readiness below 40", urgency: "Critical" },
  { student: "Karthik Reddy", dept: "ECE", issue: "Failed 3 consecutive assessments", urgency: "High" },
  { student: "Rohan Gupta", dept: "IT", issue: "Timeline overdue by 2 weeks", urgency: "High" },
];
