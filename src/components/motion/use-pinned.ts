"use client";

import { useEffect, useState } from "react";

/** Pinned scroll chapters only where a whole chapter fits. Matches `.chapters-pin` in globals.css. */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 720px)";

/** Whether pinned chapter sections are pinned on this screen; false in server HTML. */
export function usePinned(): boolean {
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return pinned;
}
