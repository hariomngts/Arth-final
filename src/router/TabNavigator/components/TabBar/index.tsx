import {NavigationHelpers, NavigationState} from '@react-navigation/native';
import {ICONS} from 'assets';
import {Image, Svg} from 'primitives';
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Color from 'themes/colors';
import {normalize, vh, vw} from 'themes/metrics';

interface DashboardTabBarProps {
  state: NavigationState;
  descriptors: {[key: string]: any}; // You can use 'any' or define a custom type for your descriptors
  navigation: NavigationHelpers<any, any>; // Using 'any' as type arguments
}

const getTabLogo = (name: string) => {
  switch (name) {
    case 'Home':
      return ICONS.home;
    case 'Policies':
      return ICONS.policies;
    case 'Claims':
      return ICONS.claims;
    default:
      return ICONS.account;
  }
};

const DashboardTabBar: React.FC<DashboardTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const {bottom} = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: '#5166E9',
        // paddingBottom: 17,
        paddingBottom: bottom,
        paddingHorizontal: vw(24),
      }}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityState={isFocused ? {selected: true} : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{
              flex: 1,
              alignItems: 'center',
              // marginHorizontal: vw(10),
              marginTop: vh(12),
              // backgroundColor: 'red',
            }}
            key={route.key} // Add a key prop to each tab for React to uniquely identify them
          >
            <Svg
              Component={getTabLogo(route.name)}
              style={{
                height: vw(30),
                width: vw(30),
                alignSelf: 'center',
                marginBottom: vh(4),
              }}
            />
            <Text style={{color: Color.white, fontSize: 14}}>{label}</Text>
            {isFocused && (
              <View
                style={{
                  marginTop: vh(8),
                  height: vw(4),
                  width: '60%',
                  borderRadius: 100,
                  backgroundColor: Color.white,
                }}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default DashboardTabBar;
