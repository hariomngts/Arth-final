import {BasicTextProps} from 'primitives/@types';
import React from 'react';
import {normalize} from 'themes/metrics';

import BaseText from '../Base';

const H1 = (props: BasicTextProps) => {
  const {children, ...rest} = props;

  return (
    <BaseText fontSize={normalize(21)} {...rest}>
      {children}
    </BaseText>
  );
};

export default H1;
