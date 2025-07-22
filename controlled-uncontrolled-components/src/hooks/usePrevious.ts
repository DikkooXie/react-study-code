import { type ComponentState, type PropsWithoutRef, useEffect, useRef } from 'react';

export default function usePrevious<T>(value: PropsWithoutRef<T> | ComponentState) {
  const ref = useRef<T>(undefined);
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}