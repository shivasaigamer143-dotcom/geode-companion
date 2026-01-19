'use client';
import { useMemo } from 'react';

// Recommended by react-firebase-hooks
export const useMemoFirebase = <T>(
  factory: () => T,
  deps: React.DependencyList | undefined
) => {
  return useMemo(factory, deps);
};
