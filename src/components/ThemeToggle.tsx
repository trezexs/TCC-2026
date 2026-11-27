import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={`text-topbar-foreground hover:bg-white/10 shrink-0 h-9 w-9 ${className || ""}`}
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Ativar Modo Claro" : "Ativar Modo Escuro"}
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Modo Claro" : "Modo Escuro (TI Verde)"}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 text-amber-400 transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-300 -rotate-12" />
      )}
    </Button>
  );
}

export default ThemeToggle;
