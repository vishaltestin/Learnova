export type Role = "student" | "instructor" | "admin";

export type Level = "Beginner" | "Intermediate" | "Advanced";

export type Category =
  | "Web Development"
  | "Data Science"
  | "Design"
  | "Marketing"
  | "Business"
  | "Cloud & DevOps"
  | "Cybersecurity";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  location: string;
  joinedAt: string;
  status: "active" | "inactive" | "suspended";
  /** Tailwind-friendly gradient pair used to render the generated avatar. */
  hue: number;
}

export interface Instructor extends User {
  role: "instructor";
  bio: string;
  expertise: string[];
  rating: number;
  students: number;
  courses: number;
  revenue: number;
  responseRate: number;
}

export interface Student extends User {
  role: "student";
  enrolledCourseIds: string[];
  streak: number;
  learningHours: number;
  plan: "Free" | "Pro" | "Teams";
}

export type LessonType = "video" | "reading" | "quiz" | "lab";

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  /** Duration in minutes. */
  duration: number;
  preview?: boolean;
  description: string;
  /** Key takeaways rendered under the player. */
  takeaways?: string[];
  resources?: { label: string; kind: "pdf" | "code" | "link" }[];
  transcript?: string[];
  quizId?: string;
}

export interface Module {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}

export interface Review {
  id: string;
  author: string;
  hue: number;
  rating: number;
  date: string;
  title: string;
  body: string;
  helpful: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: Category;
  level: Level;
  instructorId: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  updatedAt: string;
  language: string;
  hue: number;
  tags: string[];
  outcomes: string[];
  requirements: string[];
  modules: Module[];
  bestseller?: boolean;
  trending?: boolean;
  certificate: boolean;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  passingScore: number;
  timeLimitMinutes: number;
  questions: Question[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  courseId: string;
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  takenAt: string;
  answers: Record<string, string>;
  durationSeconds: number;
}

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
  lastLessonId: string | null;
  completedLessonIds: string[];
  completedAt?: string;
}

export interface Certificate {
  id: string;
  courseId: string;
  studentName: string;
  issuedAt: string;
  credentialId: string;
  finalScore: number;
}

export interface ActivityItem {
  id: string;
  type: "lesson" | "quiz" | "certificate" | "enrollment" | "streak" | "review";
  title: string;
  detail: string;
  at: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
  kind: "info" | "success" | "warning" | "message";
  audience: Role[];
}

export interface SeriesPoint {
  label: string;
  [key: string]: string | number;
}
