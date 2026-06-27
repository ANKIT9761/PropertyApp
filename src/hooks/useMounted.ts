"use client";

import { useEffect, useState } from "react";

/** Returns true only after the client has hydrated. Use to defer animations. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
