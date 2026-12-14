import { useRef, useState } from "react";

const tones = { success: "border-success/30 bg-success-soft text-success", danger: "border-danger/30 bg-danger-soft text-danger" };

/** const [toast, show] = useToast();  render {toast} once, call show("Saved") / show("Oops", "danger") */
export function useToast() {
  const [t, setT] = useState(null);
  const timer = useRef();
  const show = (text, tone = "success") => {
    setT({ text, tone });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setT(null), 4000);
  };
  const node = t && (
    <div role="status" className={`fixed bottom-6 right-6 z-[60] max-w-sm rounded-card border px-4 py-3 text-sm font-medium shadow-lg ${tones[t.tone]}`}>{t.text}</div>
  );
  return [node, show];
}
