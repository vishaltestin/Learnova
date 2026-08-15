import {
  Award, BarChart3, BookOpen, Compass, CreditCard, GraduationCap, LayoutDashboard,
  LineChart, Settings, ShieldCheck, TrendingUp, UserCog, Users, type LucideIcon,
} from "lucide-react";
import type { Role } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  exact?: boolean;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const navByRole: Record<Role, NavSection[]> = {
  student: [
    {
      label: "Learn",
      items: [
        { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard, exact: true },
        { label: "My Courses", href: "/student/my-courses", icon: BookOpen },
        { label: "Browse Catalog", href: "/student/courses", icon: Compass },
      ],
    },
    {
      label: "Achievements",
      items: [
        { label: "Progress", href: "/student/progress", icon: TrendingUp },
        { label: "Certificates", href: "/student/certificates", icon: Award },
      ],
    },
    {
      label: "Account",
      items: [{ label: "Settings", href: "/student/settings", icon: Settings }],
    },
  ],
  instructor: [
    {
      label: "Teaching",
      items: [
        { label: "Dashboard", href: "/instructor/dashboard", icon: LayoutDashboard, exact: true },
        { label: "My Courses", href: "/instructor/courses", icon: BookOpen },
        { label: "Students", href: "/instructor/students", icon: Users },
      ],
    },
    {
      label: "Insights",
      items: [
        { label: "Analytics", href: "/instructor/analytics", icon: LineChart },
        { label: "Earnings", href: "/instructor/earnings", icon: CreditCard },
      ],
    },
    {
      label: "Account",
      items: [{ label: "Settings", href: "/instructor/settings", icon: Settings }],
    },
  ],
  admin: [
    {
      label: "Overview",
      items: [
        { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, exact: true },
        { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { label: "Revenue", href: "/admin/revenue", icon: TrendingUp },
      ],
    },
    {
      label: "Management",
      items: [
        { label: "Users", href: "/admin/users", icon: Users },
        { label: "Instructors", href: "/admin/instructors", icon: GraduationCap },
        { label: "Courses", href: "/admin/courses", icon: BookOpen },
        { label: "Moderation", href: "/admin/moderation", icon: ShieldCheck, badge: "4" },
      ],
    },
    {
      label: "Account",
      items: [{ label: "Settings", href: "/admin/settings", icon: UserCog }],
    },
  ],
};

export const roleHome: Record<Role, string> = {
  student: "/student/dashboard",
  instructor: "/instructor/dashboard",
  admin: "/admin/dashboard",
};

export const roleLabel: Record<Role, string> = {
  student: "Student",
  instructor: "Instructor",
  admin: "Administrator",
};
