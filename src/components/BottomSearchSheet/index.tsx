import {ICONS} from 'assets';
import IconButton from 'components/IconButton';
import {BaseInput} from 'components/Inputs';
import ModalWrapper from 'components/ModalWrapper';
import {CustomModalWrapperProps} from 'components/ModalWrapper/@types';
import {Column, H1, H6, H9, Row, Spacer} from 'primitives';
import React, {forwardRef, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';

import {propType} from './@types';
// import { BottomButtonWrapper } from '@/screens/AddListing/components';
import {useBottomSearchSheetController} from './BottomSearchSheetController';
import RenderList from './RenderList';
import {styles} from './styles';

const BottomSearchSheet = forwardRef(
  (props: propType, ref: React.Ref<CustomModalWrapperProps | null>) => {
    // const { Images, Fonts, Gutters } = useTheme();
    const {t} = useTranslation(['common']);

    const {
      bottomSearchSheetRef,
      handleSearch,
      filteredData,
      onClosePress,
      handleSelectedItems,
      selected,
      search,
      resetSearchField,
    } = useBottomSearchSheetController(
      ref,
      props?.data,
      props?.initalValue,
      props.header,
    );

    const isChipView = props?.extraProps?.chipViewEnabled ?? false;

    const handleRightButtonPress = () => {
      resetSearchField();
      props?.onRightButtonPress && props?.onRightButtonPress(selected);
    };

    const handleLeftButtonPress = () => {
      resetSearchField();
      handleSelectedItems([]);
      if (props?.onLeftButtonPress) props?.onLeftButtonPress();
    };
    const handleOnSelect = (item: any) => {
      props?.onSelect && props?.onSelect(item);
      handleSelectedItems(item);
    };
    const _renderItem = useCallback(
      ({item, index}: {item: unknown; index: number}) => {
        return (
          <RenderList
            dataArray={props?.data}
            item={item}
            index={index}
            selected={selected}
            handleSelectedItems={() => handleOnSelect(item)}
            chipViewEnabled={isChipView}
          />
        );
      },
      [selected],
    );

    const EmptyComponent = () => {
      return <H1 center>No items to show</H1>;
    };
    return (
      <ModalWrapper
        hasBackdrop
        ref={bottomSearchSheetRef}
        onModalHide={() => bottomSearchSheetRef.current?.hide()}
        modalCustomStyle={styles.wrapperStyle}>
        {/* <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'height' : undefined}
          style={styles.avoidingView}> */}
        <Column {...styles.bottomModalView}>
          <Row {...styles.innerBottomWrapper}>
            {props?.header && <H6>{props?.header}</H6>}
          </Row>
          {props?.subHeader && (
            <H9
              fontSize={12}
              // style={(Fonts.PoppinsRegular, Gutters.smallTMargin)}
            >
              {props?.subHeader}
            </H9>
          )}
          {isChipView ? null : (
            <>
              <Spacer />
              <BaseInput
                label={'Search'}
                value={search}
                onChangeText={handleSearch}
              />
            </>
          )}
          <Spacer medium />
          <ScrollView showsVerticalScrollIndicator={true}>
            <FlatList
              bounces={false}
              data={filteredData}
              scrollEnabled={false}
              renderItem={_renderItem}
              ListEmptyComponent={EmptyComponent}
              showsVerticalScrollIndicator={false}
              keyExtractor={item => JSON.stringify(item?.title)}
              contentContainerStyle={[
                // {flex: 1},
                props?.extraProps?.chipViewEnabled
                  ? {flexDirection: 'row', flexWrap: 'wrap', gap: 10}
                  : {},
              ]}
            />
          </ScrollView>
        </Column>
        {/* </KeyboardAvoidingView> */}
        {/* <BottomButtonWrapper
            leftTitle={'Cancel'}
            rightTitle={'Add'}
            onLeftButtonPress={handleLeftButtonPress}
            onRightButtonPress={handleRightButtonPress}
          /> */}
      </ModalWrapper>
    );
  },
);

export default React.memo(BottomSearchSheet);
