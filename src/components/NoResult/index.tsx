import React from 'react';
import Color from 'themes/colors';
import { Column, H7 } from 'primitives';
import { normalize } from 'themes/metrics';
import { useTranslation } from 'react-i18next';

const NoResult = (props: any) => {
  const { t } = useTranslation();
  const { title = t('no_result'), containerStyle, textProps } = props;

  return (
    <Column {...containerStyle}>
      <H7
        center
        color={Color.midGrey}
        medium
        marginTop={normalize(50)}
        {...textProps}>
        {title}
      </H7>
    </Column>
  );
};

export default NoResult;
