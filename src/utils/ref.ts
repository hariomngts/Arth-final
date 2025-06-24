function callRefMethod<T extends { [key: string]: (...arg: any[]) => any }>(
  ref: any,
  method: keyof T,
  ...args: Parameters<T[keyof T]>
): ReturnType<T[keyof T]> | null {
  try {
    return ref.current?.[method]?.(...args) ?? null;
  } catch {
    return null;
  }
}

const mergeRefs =
  (...refs: any) =>
  (value: any) => {
    for (let i = 0; i < refs.length; i += 1) {
      const ref = refs[i];

      if (typeof ref === 'function') {
        ref(value);
      } else if (ref) {
        ref.current = value;
      }
    }
  };

export { callRefMethod, mergeRefs };
