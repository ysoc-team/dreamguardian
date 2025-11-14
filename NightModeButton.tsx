import { useState } from "react";

export default function NightModeButton() {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className="fixed bottom-24 right-4 z-40 rounded-full px-5 py-3 text-sm font-semibold btn-glow"
      aria-pressed={on}
    >
      {on ? "Stop Night Mode" : "Start Night Mode"}
    </button>
  );
}
