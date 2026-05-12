'use client';

import { useCallback, useState } from 'react';

export function useTweaks<T extends Record<string, unknown>>(defaults: T) {
  const [tweaks, setTweaks] = useState<T>(defaults);

  const setTweak = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setTweaks((prev) => ({ ...prev, [key]: value }));
  }, []);

  return [tweaks, setTweak] as const;
}
