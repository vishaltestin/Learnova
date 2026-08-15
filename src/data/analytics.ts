import type { ActivityItem, NotificationItem } from "@/types";

/* ------------------------------------------------------------------ *
 * Student analytics
 * ------------------------------------------------------------------ */
export const studentWeeklyActivity = [
  { label: "Mon", minutes: 45, lessons: 2 },
  { label: "Tue", minutes: 72, lessons: 3 },
  { label: "Wed", minutes: 28, lessons: 1 },
  { label: "Thu", minutes: 96, lessons: 4 },
  { label: "Fri", minutes: 61, lessons: 3 },
  { label: "Sat", minutes: 124, lessons: 5 },
  { label: "Sun", minutes: 83, lessons: 3 },
];

export const studentMonthlyProgress = [
  { label: "Feb", hours: 14, completed: 6 },
  { label: "Mar", hours: 22, completed: 11 },
  { label: "Apr", hours: 19, completed: 9 },
  { label: "May", hours: 31, completed: 16 },
  { label: "Jun", hours: 27, completed: 13 },
  { label: "Jul", hours: 38, completed: 21 },
  { label: "Aug", hours: 24, completed: 12 },
];

export const studentSkillBreakdown = [
  { label: "Frontend", value: 82 },
  { label: "TypeScript", value: 74 },
  { label: "Architecture", value: 61 },
  { label: "Design", value: 43 },
  { label: "Data", value: 29 },
];

export const studentQuizHistory = [
  { label: "Mar", score: 68 },
  { label: "Apr", score: 74 },
  { label: "May", score: 71 },
  { label: "Jun", score: 83 },
  { label: "Jul", score: 88 },
  { label: "Aug", score: 92 },
];

/* ------------------------------------------------------------------ *
 * Instructor analytics
 * ------------------------------------------------------------------ */
export const instructorRevenueSeries = [
  { label: "Sep", revenue: 24800, enrollments: 214 },
  { label: "Oct", revenue: 29400, enrollments: 261 },
  { label: "Nov", revenue: 41200, enrollments: 358 },
  { label: "Dec", revenue: 52600, enrollments: 471 },
  { label: "Jan", revenue: 46900, enrollments: 402 },
  { label: "Feb", revenue: 38700, enrollments: 331 },
  { label: "Mar", revenue: 44100, enrollments: 379 },
  { label: "Apr", revenue: 47800, enrollments: 411 },
  { label: "May", revenue: 51300, enrollments: 438 },
  { label: "Jun", revenue: 56200, enrollments: 486 },
  { label: "Jul", revenue: 61400, enrollments: 529 },
  { label: "Aug", revenue: 43900, enrollments: 372 },
];

export const instructorEngagement = [
  { label: "Week 1", completion: 94, engagement: 88 },
  { label: "Week 2", completion: 81, engagement: 79 },
  { label: "Week 3", completion: 68, engagement: 71 },
  { label: "Week 4", completion: 59, engagement: 64 },
  { label: "Week 5", completion: 52, engagement: 58 },
  { label: "Week 6", completion: 47, engagement: 54 },
];

export const instructorRatingSpread = [
  { label: "5★", value: 2412, fill: "var(--chart-5)" },
  { label: "4★", value: 561, fill: "var(--chart-1)" },
  { label: "3★", value: 148, fill: "var(--chart-2)" },
  { label: "2★", value: 43, fill: "var(--chart-3)" },
  { label: "1★", value: 20, fill: "var(--chart-4)" },
];

export const instructorTrafficSources = [
  { label: "Organic search", value: 38, fill: "var(--chart-1)" },
  { label: "Learnova discovery", value: 27, fill: "var(--chart-2)" },
  { label: "Referral", value: 18, fill: "var(--chart-5)" },
  { label: "Email", value: 11, fill: "var(--chart-3)" },
  { label: "Social", value: 6, fill: "var(--chart-4)" },
];

export const instructorCoursePerformance = [
  { courseId: "c-react", enrollments: 28450, completion: 68, rating: 4.9, revenue: 486_240, trend: 12.4 },
  { courseId: "c-nextjs", enrollments: 19760, completion: 61, rating: 4.8, revenue: 312_880, trend: 24.1 },
];

export const instructorQuestions = [
  {
    id: "iq-1",
    student: "Lena Kowalski",
    hue: 292,
    courseId: "c-react",
    lesson: "Reading a React Profiler flame chart",
    question: "My commit duration is fine but interactions still feel laggy. What should I look at next?",
    at: "2026-08-14T07:40:00Z",
    answered: false,
  },
  {
    id: "iq-2",
    student: "Daniel Brooks",
    hue: 268,
    courseId: "c-nextjs",
    lesson: "The four caches and who owns them",
    question: "If I use revalidateTag inside a server action, does the router cache clear too?",
    at: "2026-08-14T05:12:00Z",
    answered: false,
  },
  {
    id: "iq-3",
    student: "Omar Haddad",
    hue: 40,
    courseId: "c-react",
    lesson: "Lab: bring a 900ms interaction under 100ms",
    question: "I got to 140ms and the remaining cost is all in a third-party chart library. Is swapping it the expected answer?",
    at: "2026-08-13T18:25:00Z",
    answered: true,
  },
  {
    id: "iq-4",
    student: "Noah Petersen",
    hue: 196,
    courseId: "c-nextjs",
    lesson: "Server components, plainly explained",
    question: "Can a server component import a client component that itself imports another server component?",
    at: "2026-08-13T11:03:00Z",
    answered: true,
  },
];

/* ------------------------------------------------------------------ *
 * Admin analytics
 * ------------------------------------------------------------------ */
export const platformRevenueSeries = [
  { label: "Sep", revenue: 412_000, refunds: 9_800, net: 402_200 },
  { label: "Oct", revenue: 468_500, refunds: 11_200, net: 457_300 },
  { label: "Nov", revenue: 597_300, refunds: 14_600, net: 582_700 },
  { label: "Dec", revenue: 731_900, refunds: 21_400, net: 710_500 },
  { label: "Jan", revenue: 648_200, refunds: 16_100, net: 632_100 },
  { label: "Feb", revenue: 574_600, refunds: 13_900, net: 560_700 },
  { label: "Mar", revenue: 621_400, refunds: 15_200, net: 606_200 },
  { label: "Apr", revenue: 663_800, refunds: 14_800, net: 649_000 },
  { label: "May", revenue: 709_100, refunds: 17_300, net: 691_800 },
  { label: "Jun", revenue: 764_500, refunds: 18_900, net: 745_600 },
  { label: "Jul", revenue: 812_700, refunds: 19_600, net: 793_100 },
  { label: "Aug", revenue: 586_300, refunds: 12_400, net: 573_900 },
];

export const platformUserGrowth = [
  { label: "Sep", students: 41200, instructors: 186 },
  { label: "Oct", students: 46800, instructors: 197 },
  { label: "Nov", students: 54100, instructors: 214 },
  { label: "Dec", students: 63700, instructors: 229 },
  { label: "Jan", students: 71400, instructors: 241 },
  { label: "Feb", students: 78200, instructors: 253 },
  { label: "Mar", students: 85900, instructors: 268 },
  { label: "Apr", students: 93600, instructors: 279 },
  { label: "May", students: 102300, instructors: 291 },
  { label: "Jun", students: 112800, instructors: 306 },
  { label: "Jul", students: 124500, instructors: 318 },
  { label: "Aug", students: 131900, instructors: 327 },
];

export const platformCategoryMix = [
  { label: "Web Development", value: 34, fill: "var(--chart-1)" },
  { label: "Data Science", value: 22, fill: "var(--chart-2)" },
  { label: "Cloud & DevOps", value: 17, fill: "var(--chart-5)" },
  { label: "Design", value: 12, fill: "var(--chart-4)" },
  { label: "Marketing", value: 8, fill: "var(--chart-3)" },
  { label: "Cybersecurity", value: 4, fill: "var(--chart-6)" },
  { label: "Business", value: 3, fill: "var(--chart-2)" },
];

export const platformRetention = [
  { label: "Week 0", cohortA: 100, cohortB: 100 },
  { label: "Week 1", cohortA: 78, cohortB: 71 },
  { label: "Week 2", cohortA: 64, cohortB: 55 },
  { label: "Week 3", cohortA: 56, cohortB: 47 },
  { label: "Week 4", cohortA: 51, cohortB: 42 },
  { label: "Week 6", cohortA: 46, cohortB: 37 },
  { label: "Week 8", cohortA: 43, cohortB: 34 },
];

export const platformGeography = [
  { label: "India", students: 31240, revenue: 892_400 },
  { label: "United States", students: 27810, revenue: 1_642_900 },
  { label: "United Kingdom", students: 12470, revenue: 618_300 },
  { label: "Germany", students: 10930, revenue: 541_700 },
  { label: "Brazil", students: 9640, revenue: 284_100 },
  { label: "Nigeria", students: 8320, revenue: 196_800 },
  { label: "Japan", students: 7150, revenue: 388_500 },
  { label: "Australia", students: 6480, revenue: 341_200 },
];

export const platformDeviceMix = [
  { label: "Desktop", value: 58, fill: "var(--chart-1)" },
  { label: "Mobile", value: 31, fill: "var(--chart-2)" },
  { label: "Tablet", value: 11, fill: "var(--chart-5)" },
];

export const revenueByCategory = [
  { label: "Web Development", thisYear: 2_684_000, lastYear: 1_912_000 },
  { label: "Data Science", thisYear: 1_741_000, lastYear: 1_386_000 },
  { label: "Cloud & DevOps", thisYear: 1_398_000, lastYear: 968_000 },
  { label: "Design", thisYear: 894_000, lastYear: 712_000 },
  { label: "Marketing", thisYear: 612_000, lastYear: 548_000 },
  { label: "Cybersecurity", thisYear: 486_000, lastYear: 231_000 },
  { label: "Business", thisYear: 274_000, lastYear: 219_000 },
];

export const payoutQueue = [
  { id: "p-1", instructorId: "i-priya", period: "July 2026", amount: 61_400, status: "Paid", date: "2026-08-05" },
  { id: "p-2", instructorId: "i-tobias", period: "July 2026", amount: 48_920, status: "Paid", date: "2026-08-05" },
  { id: "p-3", instructorId: "i-daniel", period: "July 2026", amount: 33_150, status: "Processing", date: "2026-08-12" },
  { id: "p-4", instructorId: "i-marcus", period: "July 2026", amount: 29_780, status: "Processing", date: "2026-08-12" },
  { id: "p-5", instructorId: "i-sofia", period: "July 2026", amount: 26_340, status: "Pending", date: "2026-08-15" },
  { id: "p-6", instructorId: "i-aisha", period: "July 2026", amount: 24_610, status: "Pending", date: "2026-08-15" },
  { id: "p-7", instructorId: "i-rahul", period: "July 2026", amount: 21_870, status: "Pending", date: "2026-08-15" },
  { id: "p-8", instructorId: "i-hannah", period: "July 2026", amount: 17_240, status: "On hold", date: "2026-08-15" },
];

export const moderationQueue = [
  {
    id: "mq-1",
    kind: "Course review",
    subject: "Applied Machine Learning Foundations",
    reason: "Reported as off-topic promotional content",
    reporter: "Automated filter",
    severity: "Low",
    at: "2026-08-14T06:20:00Z",
  },
  {
    id: "mq-2",
    kind: "New course",
    subject: "Rapid Prompt Engineering Bootcamp",
    reason: "Awaiting curriculum quality review",
    reporter: "Instructor submission",
    severity: "Medium",
    at: "2026-08-13T15:44:00Z",
  },
  {
    id: "mq-3",
    kind: "Refund request",
    subject: "AWS Solutions Architect Essentials",
    reason: "Requested outside the 30-day window",
    reporter: "Liam O'Sullivan",
    severity: "Medium",
    at: "2026-08-13T09:11:00Z",
  },
  {
    id: "mq-4",
    kind: "Account",
    subject: "liam.osullivan@shamrock.ie",
    reason: "Multiple failed payment attempts",
    reporter: "Billing system",
    severity: "High",
    at: "2026-08-12T20:03:00Z",
  },
];

export const systemHealth = [
  { label: "API latency (p95)", value: "142 ms", delta: -8, good: true },
  { label: "Video start time", value: "0.9 s", delta: -12, good: true },
  { label: "Error rate", value: "0.04%", delta: 2, good: true },
  { label: "Uptime (30d)", value: "99.98%", delta: 0, good: true },
];

/* ------------------------------------------------------------------ *
 * Activity & notifications
 * ------------------------------------------------------------------ */
export const studentActivity: ActivityItem[] = [
  { id: "ac-1", type: "quiz", title: "Scored 92% on Rendering Mental Model", detail: "Advanced React Patterns & Performance", at: "2026-08-14T08:10:00Z" },
  { id: "ac-2", type: "lesson", title: "Completed “Compound components in practice”", detail: "Advanced React Patterns & Performance", at: "2026-08-14T07:32:00Z" },
  { id: "ac-3", type: "streak", title: "12-day learning streak reached", detail: "Your longest streak yet — keep it going", at: "2026-08-14T06:00:00Z" },
  { id: "ac-4", type: "lesson", title: "Completed “Server components, plainly explained”", detail: "Full-Stack Next.js 15 Masterclass", at: "2026-08-13T19:47:00Z" },
  { id: "ac-5", type: "certificate", title: "Earned a certificate", detail: "TypeScript in Depth for Product Teams", at: "2026-08-12T16:20:00Z" },
  { id: "ac-6", type: "enrollment", title: "Enrolled in Data Analysis with Python & Pandas", detail: "Recommended based on your goals", at: "2026-08-11T10:05:00Z" },
  { id: "ac-7", type: "quiz", title: "Scored 88% on Generics & Inference", detail: "TypeScript in Depth for Product Teams", at: "2026-08-10T21:18:00Z" },
  { id: "ac-8", type: "review", title: "Left a 5-star review", detail: "TypeScript in Depth for Product Teams", at: "2026-08-10T20:55:00Z" },
];

export const instructorActivity: ActivityItem[] = [
  { id: "ia-1", type: "enrollment", title: "18 new enrolments today", detail: "Advanced React Patterns & Performance", at: "2026-08-14T08:45:00Z" },
  { id: "ia-2", type: "review", title: "New 5-star review from Lena Kowalski", detail: "“The profiler module alone paid for the course”", at: "2026-08-14T07:30:00Z" },
  { id: "ia-3", type: "quiz", title: "Final assessment pass rate up 6pts", detail: "Full-Stack Next.js 15 Masterclass", at: "2026-08-13T22:10:00Z" },
  { id: "ia-4", type: "certificate", title: "43 certificates issued this week", detail: "Across both published courses", at: "2026-08-13T09:00:00Z" },
  { id: "ia-5", type: "lesson", title: "Draft lesson saved", detail: "“Compiler-era memoisation” — Module 4", at: "2026-08-12T17:26:00Z" },
];

export const adminActivity: ActivityItem[] = [
  { id: "aa-1", type: "enrollment", title: "1,284 new sign-ups in the last 24h", detail: "Up 11% week over week", at: "2026-08-14T09:00:00Z" },
  { id: "aa-2", type: "review", title: "Course submitted for review", detail: "“Rapid Prompt Engineering Bootcamp” by a new instructor", at: "2026-08-13T15:44:00Z" },
  { id: "aa-3", type: "certificate", title: "2,913 certificates issued in August", detail: "Highest month on record", at: "2026-08-13T08:15:00Z" },
  { id: "aa-4", type: "quiz", title: "Payout run scheduled", detail: "$264,310 across 27 instructors", at: "2026-08-12T11:40:00Z" },
  { id: "aa-5", type: "streak", title: "Uptime target met for the 14th month", detail: "99.98% over the trailing 30 days", at: "2026-08-11T07:00:00Z" },
];

export const notifications: NotificationItem[] = [
  {
    id: "n-1",
    title: "New lesson published",
    body: "Priya Raghavan added “Compiler-era memoisation” to Advanced React Patterns.",
    at: "2026-08-14T08:20:00Z",
    read: false,
    kind: "info",
    audience: ["student"],
  },
  {
    id: "n-2",
    title: "You're 3 lessons from a certificate",
    body: "Finish Module 5 of TypeScript in Depth to unlock your credential.",
    at: "2026-08-14T06:05:00Z",
    read: false,
    kind: "success",
    audience: ["student"],
  },
  {
    id: "n-3",
    title: "Streak reminder",
    body: "You're on a 12-day streak. A 15-minute lesson keeps it alive.",
    at: "2026-08-13T18:00:00Z",
    read: true,
    kind: "warning",
    audience: ["student"],
  },
  {
    id: "n-4",
    title: "New question from Lena Kowalski",
    body: "“My commit duration is fine but interactions still feel laggy…”",
    at: "2026-08-14T07:40:00Z",
    read: false,
    kind: "message",
    audience: ["instructor"],
  },
  {
    id: "n-5",
    title: "July payout confirmed",
    body: "$61,400 has been transferred to your linked account.",
    at: "2026-08-05T10:00:00Z",
    read: true,
    kind: "success",
    audience: ["instructor"],
  },
  {
    id: "n-6",
    title: "Course pending review",
    body: "“Rapid Prompt Engineering Bootcamp” has been waiting 18 hours.",
    at: "2026-08-14T08:00:00Z",
    read: false,
    kind: "warning",
    audience: ["admin"],
  },
  {
    id: "n-7",
    title: "Revenue milestone",
    body: "Platform net revenue crossed $7.4M for the trailing twelve months.",
    at: "2026-08-13T12:00:00Z",
    read: false,
    kind: "success",
    audience: ["admin"],
  },
  {
    id: "n-8",
    title: "Weekly digest is ready",
    body: "Enrolments, completion and revenue for the week ending 10 August.",
    at: "2026-08-11T07:30:00Z",
    read: true,
    kind: "info",
    audience: ["admin", "instructor"],
  },
];
