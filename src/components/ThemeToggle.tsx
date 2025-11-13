
import { useEffect, useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after component mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const getThemeIcon = () => {
    if (theme === 'system') {
      return <Monitor className="h-[1.2rem] w-[1.2rem] text-primary transition-all duration-300" />;
    }
    return theme === 'dark' ? (
      <Sun className="h-[1.2rem] w-[1.2rem] text-primary transition-all duration-300" />
    ) : (
      <Moon className="h-[1.2rem] w-[1.2rem] text-primary transition-all duration-300" />
    );
  };

  const toggleTheme = () => {
    if (theme === 'system') {
      setTheme('dark');
      return;
    }
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="w-10 h-10 rounded-full bg-secondary/50 backdrop-blur-sm transition-all hover:bg-secondary"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <div className="relative w-6 h-6 transition-transform duration-300" style={{ transform: theme === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
        {getThemeIcon()}
      </div>
    </Button>
  );
};

export default ThemeToggle;
