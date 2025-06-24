import React from 'react';
import BaseText from '../Base';
import { normalize } from 'themes/metrics';
import { BasicTextProps } from 'primitives/@types';

const H4 = (props: BasicTextProps) => {
  const { children, ...rest } = props;

  return (
    <BaseText fontSize={normalize(22)} {...rest}>
      {children}
    </BaseText>
  );
};

export default H4;
