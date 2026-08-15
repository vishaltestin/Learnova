"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hint } from "@/components/ui/misc";

export const themeScript = `
(function(){try{var t=localStorage.getItem('learnova.theme');
if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}
}catch(e){}})();
`;

export function ThemeToggle() {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("learnova.theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }

  return (
    <Hint label={dark ? "Switch to light" : "Switch to dark"}>
      <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label="Toggle theme" className="relative overflow-hidden">
        <Sun className={`absolute transition-all duration-500 ${dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
        <Moon className={`absolute transition-all duration-500 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
      </Button>
    </Hint>
  );
}
