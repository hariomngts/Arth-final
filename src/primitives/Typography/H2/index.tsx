import React from 'react';
import BaseText from '../Base';
import { normalize } from 'themes/metrics';
import { BasicTextProps } from 'primitives/@types';

const H2 = (props: BasicTextProps) => {
  const { children, ...rest } = props;

  return (
    <BaseText fontSize={normalize(26)} {...rest}>
      {children}
    </BaseText>
  );
};

export default H2;
