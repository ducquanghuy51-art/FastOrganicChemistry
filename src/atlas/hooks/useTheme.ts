import { useEffect, useState } from 'react';

export type UiTheme = 'light' | 'dark';

export function useTheme(): {
  theme: UiTheme;
  toggleTheme: () => void;
} {
  const [theme, setTheme] = useState<UiTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem('jsatlas-theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('jsatlas-theme', theme);
    } catch {
      // Ignore storage restrictions in sandboxed iframe
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
}
