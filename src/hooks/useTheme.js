/**
 * Hook useTheme — mengelola tema light/dark
 * Tema awal gelap; pilihan manual pengguna disimpan di localStorage.
 */
import { useState, useCallback } from 'react';
import { startThemeReveal, canRevealTheme } from '../lib/themeReveal';

let themeTransitionTimer = null;

function enableThemeTransition() {
  const root = document.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  root.classList.add('theme-transition');
  window.clearTimeout(themeTransitionTimer);
  themeTransitionTimer = window.setTimeout(() => {
    root.classList.remove('theme-transition');
    themeTransitionTimer = null;
  }, 420);
}

export function useTheme() {
  // Inisialisasi state dari DOM (yang sudah diatur oleh script anti-FOUC di index.html)
  const [theme, setThemeState] = useState(() => {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  // Sinkronkan class 'dark' di <html> dan simpan ke localStorage.
  // Dengan View Transitions, perubahan class dibungkus glitch klip-path;
  // tanpa dukungan, jatuh ke fade warna singkat seperti sebelumnya.
  const setTheme = useCallback((newTheme) => {
    const commit = () => {
      setThemeState(newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('theme', newTheme);
    };

    if (canRevealTheme()) {
      startThemeReveal(commit);
    } else {
      enableThemeTransition();
      commit();
    }
  }, []);

  // Toggle antara light dan dark
  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme, isDark: theme === 'dark' };
}
