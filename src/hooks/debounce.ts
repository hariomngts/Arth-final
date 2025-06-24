import { useRef } from 'react';

function useDebounce() {
  const ref = useRef<any>();

  const debounce = (func: Function, ms: number, ...args: any) => {
    if (ref && ref.current) {
      clearTimeout(ref.current);
      ref.current = null;
    }
    ref.current = setTimeout(() => {
      func(...args);
    }, ms);
  };

  return {
    debounce,
  };
}

export { useDebounce };
