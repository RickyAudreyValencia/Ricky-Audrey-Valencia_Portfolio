import { useEffect, useState } from 'react';

export function useThemeMode() {
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('light', lightMode);
    document.documentElement.classList.toggle('dark', !lightMode);
  }, [lightMode]);

  return {
    lightMode,
    toggleTheme: () => setLightMode((value) => !value),
  };
}
