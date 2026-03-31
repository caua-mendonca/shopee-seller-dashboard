import { useEffect } from "react";

export function useInitTheme() {
  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(saved);
  }, []);
}
