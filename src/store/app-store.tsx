"use client";

import * as React from "react";
import { allLessons, courseById, courses } from "@/data/courses";
import { quizById } from "@/data/quizzes";
import { demoAdmin, demoInstructor, demoStudent } from "@/data/people";
import { notifications as seedNotifications } from "@/data/analytics";
import type { Certificate, Enrollment, QuizAttempt, Role, User } from "@/types";

const STORAGE_KEY = "learnova.state.v1";

interface PersistedState {
  role: Role | null;
  enrollments: Enrollment[];
  attempts: QuizAttempt[];
  certificates: Certificate[];
  wishlist: string[];
  readNotificationIds: string[];
}

/* ------------------------------------------------------------------ *
 * Seed — a returning learner with genuine history
 * ------------------------------------------------------------------ */
function firstLessonIds(courseId: string, count: number) {
  const course = courseById[courseId];
  if (!course) return [];
  return allLessons(course).slice(0, count).map((l) => l.id);
}

function seedState(): PersistedState {
  const tsLessons = firstLessonIds("c-ts", 99);
  const reactDone = firstLessonIds("c-react", 7);
  const nextDone = firstLessonIds("c-nextjs", 3);
  const uxDone = firstLessonIds("c-uxui", 2);
  const dsDone = firstLessonIds("c-ds", 1);

  const attempts: QuizAttempt[] = [
    mkAttempt("q-react-1", "c-react", 92, "2026-08-14T08:10:00Z", 214),
    mkAttempt("q-ts-1", "c-ts", 88, "2026-08-08T18:22:00Z", 271),
    mkAttempt("q-ts-2", "c-ts", 88, "2026-08-10T21:18:00Z", 402),
    mkAttempt("q-ts-final", "c-ts", 92, "2026-08-12T16:12:00Z", 812),
  ];

  return {
    role: null,
    enrollments: [
      { courseId: "c-react", enrolledAt: "2026-06-02", lastLessonId: reactDone[reactDone.length - 1] ?? null, completedLessonIds: reactDone },
      { courseId: "c-nextjs", enrolledAt: "2026-07-18", lastLessonId: nextDone[nextDone.length - 1] ?? null, completedLessonIds: nextDone },
      { courseId: "c-ts", enrolledAt: "2026-04-11", lastLessonId: tsLessons[tsLessons.length - 1] ?? null, completedLessonIds: tsLessons, completedAt: "2026-08-12" },
      { courseId: "c-uxui", enrolledAt: "2026-08-01", lastLessonId: uxDone[uxDone.length - 1] ?? null, completedLessonIds: uxDone },
      { courseId: "c-ds", enrolledAt: "2026-08-11", lastLessonId: dsDone[dsDone.length - 1] ?? null, completedLessonIds: dsDone },
    ],
    attempts,
    certificates: [
      {
        id: "cert-ts",
        courseId: "c-ts",
        studentName: demoStudent.name,
        issuedAt: "2026-08-12",
        credentialId: "LRNV-2026-TS-4417",
        finalScore: 92,
      },
    ],
    wishlist: ["c-sec", "c-aws"],
    readNotificationIds: seedNotifications.filter((n) => n.read).map((n) => n.id),
  };
}

function mkAttempt(quizId: string, courseId: string, score: number, at: string, seconds: number): QuizAttempt {
  const quiz = quizById[quizId];
  const total = quiz?.questions.length ?? 10;
  const correct = Math.round((score / 100) * total);
  return {
    id: `att-${quizId}`,
    quizId,
    courseId,
    score,
    correct,
    total,
    passed: score >= (quiz?.passingScore ?? 70),
    takenAt: at,
    answers: {},
    durationSeconds: seconds,
  };
}

/* ------------------------------------------------------------------ *
 * Context
 * ------------------------------------------------------------------ */
interface AppContextValue extends PersistedState {
  hydrated: boolean;
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
  isEnrolled: (courseId: string) => boolean;
  enroll: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => boolean;
  uncompleteLesson: (courseId: string, lessonId: string) => void;
  isLessonComplete: (courseId: string, lessonId: string) => boolean;
  setLastLesson: (courseId: string, lessonId: string) => void;
  courseProgress: (courseId: string) => number;
  completedCount: (courseId: string) => number;
  enrollmentFor: (courseId: string) => Enrollment | undefined;
  recordAttempt: (attempt: Omit<QuizAttempt, "id">) => QuizAttempt;
  bestAttempt: (quizId: string) => QuizAttempt | undefined;
  attemptsFor: (quizId: string) => QuizAttempt[];
  certificateFor: (courseId: string) => Certificate | undefined;
  toggleWishlist: (courseId: string) => void;
  isWishlisted: (courseId: string) => boolean;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadCount: number;
  resetDemo: () => void;
  totalLearningMinutes: number;
}

const AppContext = React.createContext<AppContextValue | null>(null);

const roleUsers: Record<Role, User> = {
  student: demoStudent,
  instructor: demoInstructor,
  admin: demoAdmin,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<PersistedState>(() => seedState());
  const [hydrated, setHydrated] = React.useState(false);

  // Load persisted state after mount so SSR output stays deterministic.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      /* corrupted storage — fall back to the seed */
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* quota or private mode — the demo still works in memory */
    }
  }, [state, hydrated]);

  const value = React.useMemo<AppContextValue>(() => {
    const enrollmentFor = (courseId: string) => state.enrollments.find((e) => e.courseId === courseId);

    const completedCount = (courseId: string) => enrollmentFor(courseId)?.completedLessonIds.length ?? 0;

    const courseProgress = (courseId: string) => {
      const course = courseById[courseId];
      if (!course) return 0;
      const total = allLessons(course).length;
      if (!total) return 0;
      return Math.round((completedCount(courseId) / total) * 100);
    };

    const totalLearningMinutes = state.enrollments.reduce((sum, e) => {
      const course = courseById[e.courseId];
      if (!course) return sum;
      const done = new Set(e.completedLessonIds);
      return sum + allLessons(course).filter((l) => done.has(l.id)).reduce((s, l) => s + l.duration, 0);
    }, 0);

    return {
      ...state,
      hydrated,
      user: state.role ? roleUsers[state.role] : null,
      totalLearningMinutes,

      login: (role) => setState((s) => ({ ...s, role })),
      logout: () => setState((s) => ({ ...s, role: null })),

      isEnrolled: (courseId) => state.enrollments.some((e) => e.courseId === courseId),
      enroll: (courseId) =>
        setState((s) =>
          s.enrollments.some((e) => e.courseId === courseId)
            ? s
            : {
                ...s,
                enrollments: [
                  ...s.enrollments,
                  {
                    courseId,
                    enrolledAt: new Date().toISOString().slice(0, 10),
                    lastLessonId: null,
                    completedLessonIds: [],
                  },
                ],
                wishlist: s.wishlist.filter((w) => w !== courseId),
              },
        ),

      isLessonComplete: (courseId, lessonId) =>
        enrollmentFor(courseId)?.completedLessonIds.includes(lessonId) ?? false,

      /** Returns true when this completion finished the course. */
      completeLesson: (courseId, lessonId) => {
        const course = courseById[courseId];
        const total = course ? allLessons(course).length : 0;
        const current = enrollmentFor(courseId);
        const already = current?.completedLessonIds.includes(lessonId);
        const nextCount = already ? current!.completedLessonIds.length : (current?.completedLessonIds.length ?? 0) + 1;

        setState((s) => {
          const exists = s.enrollments.some((e) => e.courseId === courseId);
          const enrollments = exists
            ? s.enrollments.map((e) =>
                e.courseId === courseId
                  ? {
                      ...e,
                      lastLessonId: lessonId,
                      completedLessonIds: e.completedLessonIds.includes(lessonId)
                        ? e.completedLessonIds
                        : [...e.completedLessonIds, lessonId],
                      completedAt:
                        e.completedLessonIds.includes(lessonId) || e.completedLessonIds.length + 1 < total
                          ? e.completedAt
                          : new Date().toISOString().slice(0, 10),
                    }
                  : e,
              )
            : [
                ...s.enrollments,
                {
                  courseId,
                  enrolledAt: new Date().toISOString().slice(0, 10),
                  lastLessonId: lessonId,
                  completedLessonIds: [lessonId],
                },
              ];
          return { ...s, enrollments };
        });

        return total > 0 && nextCount >= total;
      },

      uncompleteLesson: (courseId, lessonId) =>
        setState((s) => ({
          ...s,
          enrollments: s.enrollments.map((e) =>
            e.courseId === courseId
              ? { ...e, completedLessonIds: e.completedLessonIds.filter((id) => id !== lessonId), completedAt: undefined }
              : e,
          ),
        })),

      setLastLesson: (courseId, lessonId) =>
        setState((s) => ({
          ...s,
          enrollments: s.enrollments.map((e) =>
            e.courseId === courseId ? { ...e, lastLessonId: lessonId } : e,
          ),
        })),

      courseProgress,
      completedCount,
      enrollmentFor,

      recordAttempt: (attempt) => {
        const full: QuizAttempt = { ...attempt, id: `att-${attempt.quizId}-${Date.now()}` };
        setState((s) => {
          const next = { ...s, attempts: [full, ...s.attempts] };
          // Issue a certificate when the final assessment is passed and the
          // course is fully complete.
          const course = courseById[attempt.courseId];
          const isFinal = attempt.quizId.endsWith("-final");
          const enrollment = next.enrollments.find((e) => e.courseId === attempt.courseId);
          const total = course ? allLessons(course).length : 0;
          const done = enrollment?.completedLessonIds.length ?? 0;
          if (
            isFinal &&
            attempt.passed &&
            course &&
            total > 0 &&
            done >= total &&
            !next.certificates.some((c) => c.courseId === attempt.courseId)
          ) {
            next.certificates = [
              ...next.certificates,
              {
                id: `cert-${attempt.courseId}`,
                courseId: attempt.courseId,
                studentName: demoStudent.name,
                issuedAt: new Date().toISOString().slice(0, 10),
                credentialId: `LRNV-2026-${attempt.courseId.replace("c-", "").toUpperCase()}-${String(
                  1000 + Math.floor(attempt.score * 37),
                )}`,
                finalScore: attempt.score,
              },
            ];
          }
          return next;
        });
        return full;
      },

      bestAttempt: (quizId) =>
        state.attempts
          .filter((a) => a.quizId === quizId)
          .sort((a, b) => b.score - a.score)[0],

      attemptsFor: (quizId) => state.attempts.filter((a) => a.quizId === quizId),

      certificateFor: (courseId) => state.certificates.find((c) => c.courseId === courseId),

      toggleWishlist: (courseId) =>
        setState((s) => ({
          ...s,
          wishlist: s.wishlist.includes(courseId)
            ? s.wishlist.filter((w) => w !== courseId)
            : [...s.wishlist, courseId],
        })),

      isWishlisted: (courseId) => state.wishlist.includes(courseId),

      markNotificationRead: (id) =>
        setState((s) => ({
          ...s,
          readNotificationIds: s.readNotificationIds.includes(id)
            ? s.readNotificationIds
            : [...s.readNotificationIds, id],
        })),

      markAllNotificationsRead: () =>
        setState((s) => ({ ...s, readNotificationIds: seedNotifications.map((n) => n.id) })),

      unreadCount: seedNotifications.filter(
        (n) => (!state.role || n.audience.includes(state.role)) && !state.readNotificationIds.includes(n.id),
      ).length,

      resetDemo: () => {
        const fresh = seedState();
        setState({ ...fresh, role: state.role });
      },
    };
  }, [state, hydrated]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

/** Courses the demo student is enrolled in, with live progress attached. */
export function useEnrolledCourses() {
  const { enrollments, courseProgress } = useApp();
  return React.useMemo(
    () =>
      enrollments
        .map((e) => {
          const course = courseById[e.courseId];
          if (!course) return null;
          return { course, enrollment: e, progress: courseProgress(e.courseId) };
        })
        .filter(Boolean) as { course: (typeof courses)[number]; enrollment: Enrollment; progress: number }[],
    [enrollments, courseProgress],
  );
}
