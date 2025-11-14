import { useCallback } from "react";

export function useTTS(enabled = true) {
  const speak = useCallback(
    (text: string) => {
      if (!enabled) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1;
      utter.pitch = 1;
      utter.volume = 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    },
    [enabled],
  );

  return { speak };
}
