import React, {useMemo} from 'react';
import {
  Animated,
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
  ViewStyle,
} from 'react-native';
import Color from 'themes/colors';
import {SCREEN_WIDTH, vh, vw} from 'themes/metrics';

const TABS_DATA = [
  {
    id: 0,
    title: 'Gold Workforce Aid Trust',
  },
  {
    id: 1,
    title: 'Silver Workforce Aid Trust',
  },
  {
    id: 2,
    title: 'Bronze Workforce Aid Trust',
  },
];

interface Props {
  activeIndex: number;
  containerStyle?: ViewStyle;
  setActiveIndex: (index: number) => void;
  tabData?: {id: number; title: string}[];
}

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/**
 * Renders a custom animated tab header component.
 *
 * @param {Props} props - The props for the component.
 * @param {number} props.activeIndex - The index of the currently active tab.
 * @param {(index: number) => void} props.setActiveIndex - The function to set the active index.
 * @return {JSX.Element} The rendered custom animated tab header component.
 */
const AnimatedTab = ({
  activeIndex,
  setActiveIndex,
  containerStyle = {},
  tabData = TABS_DATA,
}: Props) => {
  const activeBtnPosition = useMemo(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    return vw(132) * activeIndex + 6;
  }, [activeIndex]);

  /**
   * Renders the active view of the custom animated tab header component.
   *
   * @return {JSX.Element} The rendered active view.
   */
  const renderActiveView = () => {
    const titleToShow = tabData.find(a => a.id === activeIndex)?.title;
    return (
      <Animated.View
        style={[
          styles.activeBtnCon,
          {width: activeIndex === 2 ? vw(132) : vw(122)},
          {
            position: 'absolute',
            left: activeBtnPosition,
            backgroundColor:
              activeIndex === 0
                ? '#FDB125'
                : activeIndex === 1
                ? '#4B5563'
                : '#E98225',
          },
        ]}>
        <Text style={styles.activeTxt}>{titleToShow}</Text>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {tabData.map(({id, title}, index) => {
        return (
          <Pressable
            key={`item-${id}`}
            style={[
              styles.itemBtnCon,
              {width: index === 2 ? vw(132) : vw(122)},
            ]}
            onPress={() => setActiveIndex(id)}>
            <Text style={styles.nonSelText}>{title}</Text>
          </Pressable>
        );
      })}
      {renderActiveView()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: vh(50),
    marginTop: vh(30),
    // borderWidth: 1,
    // borderColor: '#D0D0D0',
    borderRadius: 6,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: vw(7),
    gap: vw(10),
    // width: SCREEN_WIDTH - vw(24),
    // backgroundColor: 'tr',
  },
  itemBtnCon: {
    height: '100%',
    width: vw(122),
    // borderWidth: 1,
    borderRadius: 5,
    alignItems: 'center',
    // borderColor: '#5166E9',
    justifyContent: 'center',
  },
  nonSelText: {
    fontSize: vw(14),
    // color: '#5166E9',
    color: Color.white,
    fontWeight: '600',
    padding: vw(6),
  },
  activeBtnCon: {
    height: '100%',
    width: vw(122),
    borderRadius: 5,
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'center',
    backgroundColor: '#5166E9',
  },
  activeTxt: {
    fontSize: vw(14),
    color: Color.white,
    fontWeight: '600',
  },
});

export default AnimatedTab;
