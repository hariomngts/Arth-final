import CustomSwitch from 'components/CustomSwitch';
import {Column, H6, Row, Svg} from 'primitives';
import React from 'react';
import {
  Animated,
  LayoutAnimation,
  Platform,
  TouchableOpacity,
  UIManager,
} from 'react-native';
// import { Icons } from 'assets';
import Color from 'themes/colors';
import {SCREEN_WIDTH, normalize} from 'themes/metrics';

import {CollapsibleViewProps} from './@types';
import styles from './styles';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const CollapsibleView: React.FC<CollapsibleViewProps> = ({
  title,
  children,
  titleContainerStyle,
  withToggle = false,
  onToggle = () => {},
  toggleValue = false,
  htmlTitle,
  htmlSubtitle,
  buttonStyle,
  collapsed = true,
}) => {
  const [isExpanded, setIsExpanded] = React.useState(!collapsed);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleToggleExpand = () => {
    setIsLoading(true);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const onValueChange = () => {
    handleToggleExpand();
    onToggle(!toggleValue);
  };

  const rotateChevron = isExpanded ? '180deg' : '0deg';

  const isVisible = Boolean(
    (!withToggle && isExpanded) || (withToggle && toggleValue),
  );

  return (
    <>
      <TouchableOpacity
        activeOpacity={1}
        disabled={withToggle}
        style={[
          {
            backgroundColor: Color.blurGrey,
            borderRadius: normalize(10),
            marginHorizontal: normalize(16),
          },
          isVisible
            ? {
                borderBottomLeftRadius: 0,
                borderBottomRightRadius: 0,
                paddingTop: normalize(20),
                borderTopWidth: 1,
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderColor: Color.borderGrey2,
              }
            : {
                borderWidth: 1,
                borderColor: Color.borderGrey2,
              },
          {...titleContainerStyle},
        ]}
        onPress={handleToggleExpand}>
        <Row {...styles.subContainer}>
          {withToggle ? (
            <CustomSwitch
              value={toggleValue}
              onValueChange={onValueChange}
              disabled={isLoading}
            />
          ) : (
            <Animated.View
              style={[
                {height: 18, width: 18},
                {
                  transform: [{rotate: rotateChevron}],
                },
                buttonStyle,
              ]}>
              {/* <Svg Component={Icons.DownArrow} style={styles.svgStyle} /> */}
            </Animated.View>
          )}
        </Row>
      </TouchableOpacity>
      {isVisible && <Column {...styles.childrenContainer}>{children}</Column>}
    </>
  );
};

export default CollapsibleView;
