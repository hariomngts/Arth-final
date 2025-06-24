import {BasicButtonProps} from 'primitives/@types';
import React from 'react';

import BaseLayout from '../Base';

const RowLayout = (props: BasicButtonProps) => {
  return (
    <BaseLayout flexDirection="row" alignItems="center" {...props}>
      {props.children}
    </BaseLayout>
  );
};

export default RowLayout;
