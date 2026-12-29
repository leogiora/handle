import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

// true when the visitor asked the system for less motion
export const useCalm = () =>
  useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
