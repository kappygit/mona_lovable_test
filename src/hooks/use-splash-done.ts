import { useEffect, useState } from "react";

type SplashWindow = Window & {
  __mcSplashDone?: boolean;
};

export function isSplashGone(): boolean {
  if (typeof window === "undefined") return false;
  if ((window as SplashWindow).__mcSplashDone) return true;
  if (!document.getElementById("splash")) return true;
  return document.documentElement.classList.contains("mc-skip");
}

export function useSplashDone(): boolean {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isSplashGone()) {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener("splash-done", onDone, { once: true });
    return () => window.removeEventListener("splash-done", onDone);
  }, []);

  return done;
}
