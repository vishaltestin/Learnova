import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { AppProvider } from "@/store/app-store";
import { TooltipProvider } from "@/components/ui/misc";
import { themeScript } from "@/components/layout/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Learnova — Learn the skills that ship products",
    template: "%s · Learnova",
  },
  description:
    "Learnova is a modern learning platform for product teams: expert-led courses, hands-on labs, real assessments and verifiable certificates.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#16181f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <AppProvider>
          <TooltipProvider delayDuration={250}>{children}</TooltipProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                toast: "!rounded-xl !border-border !bg-popover !text-popover-foreground !elev-3 !font-sans",
                description: "!text-muted-foreground",
                actionButton: "!bg-primary !text-primary-foreground",
              },
            }}
          />
        </AppProvider>
      </body>
    </html>
  );
}
