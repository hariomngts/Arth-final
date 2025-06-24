import React from 'react';

import AnimatableView from '../AnimatableView';
import { AnimatableViewProps } from '../AnimatableView/@types';
import { SlideUpViewProps } from './@types';

const SlideUpView = ({
  isDisabled,
  children,
  ...rest
}: SlideUpViewProps & Partial<AnimatableViewProps>) => {
  if (isDisabled) {
    return <>{children}</>;
  }

  return (
    <AnimatableView animation='slideInUp' {...rest}>
      {children}
    </AnimatableView>
  );
};

export default SlideUpView;
