import React from 'react';
import BaseLayout from '../Base';
import { BasicButtonProps } from 'primitives/@types';

const ColumnLayout = (props: BasicButtonProps) => {
  return (
    <BaseLayout flexDirection='column' {...props}>
      {props.children}
    </BaseLayout>
  );
};

export default ColumnLayout;
