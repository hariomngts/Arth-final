import { Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import styles from './styles';
import Color from 'themes/colors';
import { TabType } from './@types';

interface TabItem { title: string; id: number }


const Tab = (props: TabType) => {
    const {
        tabData,
        toggleTab,
        containerStyle,
        labelTextStyle,
        labelContainerStyle,
        labelSelectedColor = Color.primaryBlue,
        labelTextSelectedColor = Color.white,
    } = props;
    const [currentSelected, setCurrentSelected] = useState(tabData[0]);

    const onChangeTabValue = (item: TabItem) => {
        setCurrentSelected(item);
        toggleTab(item);
    };
    const labelSelected = {
        backgroundColor: labelSelectedColor,
    };
    const textSelectedColor = {
        color: labelTextSelectedColor,
    };
    return (

        <View style={[styles.tabContainer, containerStyle]}>
            {tabData.map((element) => {
                let isSelected = element.id === currentSelected.id
                return (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => onChangeTabValue(element)}
                        disabled={isSelected}
                        style={[
                            styles.labelStyle,
                            isSelected && labelSelected,
                            labelContainerStyle,
                        ]}>
                        <Text
                            style={[
                                styles.labelTextStyle,
                                isSelected && textSelectedColor,
                                labelTextStyle,
                            ]}>
                            {element.title}
                        </Text>
                    </TouchableOpacity>
                )
            })}
        </View>
    );
};

export default Tab;
