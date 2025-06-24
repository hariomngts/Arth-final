import React from 'react';
import styles from './styles';
import { Props } from './@types';
import Tooltip from 'react-native-walkthrough-tooltip';

function ToolTip(props: Props) {
  const {
    children,
    arrowStyle,
    contentStyle,
    isVisble = false,
    placement,
    content = () => {},
    setIsVisble = () => {},
    closeOnContentInteraction = false,
    arrowSize = { width: 10, height: 10 },
    ...rest
  } = props;

  const _onClose = () => setIsVisble(false);
  return (
    <Tooltip
      onClose={_onClose}
      content={content()}
      isVisible={isVisble}
      arrowSize={arrowSize}
      placement={placement}
      arrowStyle={arrowStyle}
      showChildInTooltip={false}
      backgroundColor='transparent'
      useInteractionManager
      closeOnChildInteraction={false}
      contentStyle={[styles.contentStyle, contentStyle]}
      closeOnContentInteraction={closeOnContentInteraction}
      {...rest}>
      {children}
    </Tooltip>
  );
}
export default React.memo(ToolTip);

ToolTip.defaultProps = {
  arrowSize: {},
  arrowStyle: {},
  isVisble: false,
  contentStyle: {},
  content: () => {},
  children: () => {},
  placement: 'bottom',
  setIsVisble: () => {},
  closeOnContentInteraction: false,
};
