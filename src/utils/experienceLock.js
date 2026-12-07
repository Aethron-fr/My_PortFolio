import { useState, useEffect } from 'react';

export const EXPERIENCE_URL = 'https://onelastsmile.vercel.app/';
// Unlocks automatically at 12:00 AM IST on 3 January 2027
export const UNLOCK_DATE_ISO = '2027-01-03T00:00:00+05:30';
export const UNLOCK_TIMESTAMP = new Date(UNLOCK_DATE_ISO).getTime();

/**
 * Compute remaining time until the OneLastSmile unlock timestamp.
 */
export function getTimeRemaining(now = Date.now()) {
  const diff = UNLOCK_TIMESTAMP - now;
  if (diff <= 0) {
    return {
      isUnlocked: true,
      totalMs: 0,
      days: '000',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }

  return {
    isUnlocked: false,
    totalMs: diff,
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(3, '0'),
    hours: String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'),
    minutes: String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'),
    seconds: String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0'),
  };
}

/**
 * Live countdown hook that automatically unlocks Experience access at 3 Jan 2027, 12:00 AM IST.
 */
export function useExperienceLock() {
  const [timeState, setTimeState] = useState(() => getTimeRemaining());

  useEffect(() => {
    if (timeState.isUnlocked) return undefined;

    const timer = setInterval(() => {
      const next = getTimeRemaining();
      setTimeState(next);
      if (next.isUnlocked) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeState.isUnlocked]);

  return timeState;
}
