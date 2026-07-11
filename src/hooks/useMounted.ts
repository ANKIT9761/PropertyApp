"use client";

import { useSyncExternalStore } from "react";

/** True only in the browser after hydration — avoids SSR/client mismatches. */
export function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
