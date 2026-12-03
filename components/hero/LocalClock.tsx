'use client';

import { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
});

/**
 * Live local time in Hyderabad. Rendered only after mount — the server's
 * clock and the visitor's would never agree, so SSR shows a placeholder of
 * the same width instead of risking a hydration mismatch.
 */
export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {time ?? '--:--'}
      <span className="ml-1 opacity-60">IST</span>
    </span>
  );
}
