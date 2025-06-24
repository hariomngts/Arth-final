import { useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';

function useInterval(callback: any, delay: any) {
  const savedCallback: any = useRef();
  // Remember the latest callback.
  useFocusEffect(() => {
    savedCallback.current = callback;
  });

  // Set up the interval.
  // eslint-disable-next-line consistent-return
  useFocusEffect(() => {
    function tick() {
      savedCallback.current();
    }
    if (delay !== null) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  });
}

export { useInterval };
