import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Moon, Sun } from "lucide-react";

const THEME_KEY = "insightai.theme";


function getInitialTheme() {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem(THEME_KEY);
  return saved ? saved === "dark" : true;
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.body.classList.toggle("dark", dark);
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, [dark]);

  return (
    <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} title="Toggle theme">
      {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </Button>
  );
}
