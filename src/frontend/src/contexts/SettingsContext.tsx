import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface SettingsContextValue {
  vibrationEnabled: boolean;
  setVibrationEnabled: (v: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  defaultTarget: 33 | 99 | 100;
  setDefaultTarget: (v: 33 | 99 | 100) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

function getLS<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    if (v === null) return fallback;
    return JSON.parse(v) as T;
  } catch {
    return fallback;
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [vibrationEnabled, setVibrationEnabledState] = useState<boolean>(() =>
    getLS("ruhani_vibration", true),
  );
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() =>
    getLS("ruhani_sound", false),
  );
  const [defaultTarget, setDefaultTargetState] = useState<33 | 99 | 100>(() =>
    getLS<33 | 99 | 100>("ruhani_defaultTarget", 33),
  );

  const setVibrationEnabled = (v: boolean) => {
    setVibrationEnabledState(v);
    localStorage.setItem("ruhani_vibration", JSON.stringify(v));
  };
  const setSoundEnabled = (v: boolean) => {
    setSoundEnabledState(v);
    localStorage.setItem("ruhani_sound", JSON.stringify(v));
  };
  const setDefaultTarget = (v: 33 | 99 | 100) => {
    setDefaultTargetState(v);
    localStorage.setItem("ruhani_defaultTarget", JSON.stringify(v));
  };

  useEffect(() => {}, []);

  return (
    <SettingsContext.Provider
      value={{
        vibrationEnabled,
        setVibrationEnabled,
        soundEnabled,
        setSoundEnabled,
        defaultTarget,
        setDefaultTarget,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
