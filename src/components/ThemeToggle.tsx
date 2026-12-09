import { cookies } from "next/headers";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleTheme } from "@/app/theme-actions";

export default async function ThemeToggle() {
  const cookieStore = await cookies();
  const isDark = cookieStore.get("theme")?.value === "dark";

  return (
    <form action={toggleTheme}>
      <Button
        type="submit"
        variant="outline"
        size="icon-lg"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun /> : <Moon />}
      </Button>
    </form>
  );
}
