import React from 'react';

import { useInterval } from '../../hooks/useInterval';
import i18n from 'i18next';
import { Column, H8, Touchable } from '../../primitives';
import Color from 'themes/colors';
import { normalize } from 'themes/metrics';

const STATUS = {
  STARTED: 'Started',
  STOPPED: 'Stopped',
};

const NUM_OF_SECONDS = 120;

const formatTime = (num: number) => {
  const mins = Math.floor(num / 60);
  const secs = num % 60;
  return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const Timer = React.forwardRef((props: any, ref) => {
  const [secondsRemaining, setSecondsRemaining] =
    React.useState(NUM_OF_SECONDS);
  const [status, setStatus] = React.useState(STATUS.STOPPED);

  const handleStart = () => {
    setStatus(STATUS.STARTED);
  };

  const handleReset = () => {
    setStatus(STATUS.STOPPED);
    setSecondsRemaining(NUM_OF_SECONDS);
  };

  React.useImperativeHandle(ref, () => ({ handleReset }));

  useInterval(
    () => {
      if (secondsRemaining > 0) {
        setSecondsRemaining(secondsRemaining - 1);
      } else {
        setStatus(STATUS.STOPPED);
      }
    },
    status === STATUS.STARTED ? 1000 : null,
    // passing null stops the interval
  );

  React.useEffect(() => handleStart(), [status]);

  return (
    <Column>
      {secondsRemaining === 0 ? (
        <Touchable
          onPress={() => {
            props.onResend();
            handleReset();
          }}>
          <H8 color={Color.hotPink} medium lineHeight={normalize(21)}>
            {i18n.t('resend')}
          </H8>
        </Touchable>
      ) : (
        <H8 color={Color.hotPink} semibold>
          {formatTime(secondsRemaining)}
        </H8>
      )}
    </Column>
  );
});

export default Timer;
