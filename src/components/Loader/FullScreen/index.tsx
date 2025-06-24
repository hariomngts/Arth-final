import React from 'react';
import styles from './styles';
import Loader from '../index';
import { Column } from 'primitives';
import { BaseViewProps } from 'primitives/Layout/Base/@types';

const FullScreenLoader = (props: { containerStyle?: BaseViewProps }) => {
  const { containerStyle = styles.root, ...rest } = props;
  return (
    <Column center zIndex={1} {...containerStyle}>
      <Loader {...rest} />
    </Column>
  );
};

export default FullScreenLoader;

FullScreenLoader.defaultProps = {
  containerStyle: styles.root,
};
