import { useSyncExternalStore } from "react";

let current = { text: "", show: false };
let timer: number | undefined;
const listeners = new Set<() => void>();
const set = (next: typeof current) => {
  current = next;
  listeners.forEach(fn => fn());
};

export function toast(text: string) {
  set({ text, show: true });
  clearTimeout(timer);
  // Keep the text while the message fades out.
  timer = window.setTimeout(() => set({ text, show: false }), 2200);
}

export const useToast = () => useSyncExternalStore(
  fn => {
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  },
  () => current,
);
