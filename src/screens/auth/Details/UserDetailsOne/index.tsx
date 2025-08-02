import Slider from '@react-native-community/slider';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {saveUserStepOneApi} from 'apiServices/modules/authApi';
import {
  getCompanyApi,
  getPositionApi,
  getSectorApi,
} from 'apiServices/modules/detailFormApi';
import {ICONS} from 'assets';
import BottomSearchSheet from 'components/BottomSearchSheet';
import RenderList from 'components/BottomSearchSheet/RenderList';
import {BaseButton, NavButton} from 'components/Button';
import CustomBottomSheet from 'components/CustomBottomSheet/CustomBottomSheet';
import {DropDown} from 'components/DropDown';
import {BaseInput, TextInputField} from 'components/Inputs';
import {showSuccessToast} from 'components/Toast';
import {useDebounce} from 'hooks/debounce';
import {Column, H1, H6, H7, H9, Row, Spacer} from 'primitives';
import React, {useCallback, useRef, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSelector} from 'react-redux';
import {useTypedDispatch} from 'store';
import {logoutUser} from 'store/slices/auth/authSlice';
import Color from 'themes/colors';
import {isIOS, normalize, vh, vw} from 'themes/metrics';

import RenderBottomSheet from './RenderBottomSheet';

const UserDetailsOne = () => {
  const navigator = useNavigation<any>();
  const bottomSheetRef = useRef<any>(null);
  const bottomSheetRef1 = useRef<any>(null);
  const bottomSheetRef2 = useRef<any>(null);
  const dispatch = useTypedDispatch();
  const {userId} = useSelector((state: any) => state.userReducer);
  const [details, setDetails] = useState<any>({
    sector: '',
    company: '',
    position: '',
    salaryPercentage: '',
    months: '',
  });
  const [error, setError] = useState<any>({
    sectorError: false,
    companyError: false,
    positionError: false,
    salaryPercentageError: false,
    monthsError: false,
  });

  const saveUserDetailsOne = async () => {
    let payload = {
      ...details,
      user: {
        userId: userId,
      },
    };
    try {
      const response = await saveUserStepOneApi(payload);
      if (response.data) {
        showSuccessToast({
          label: 'Success',
          description: 'Details saved successfully!',
        });
        navigator.navigate('UserDetailsTwo', {
          policyProofId: response?.data?.policyProofId,
        });
      }
    } catch (error) {}
  };

  const checkError = () => {
    let isValid = true;
    const ab = Object.keys(details);
    ab?.map((value: any) => {
      console.log('valuee', value);
      let keyy = `${value}Error`;
      console.log(value, details[value]);
      if (details[value]?.length < 1) {
        setError((prev: any) => ({...prev, [keyy]: true}));
        isValid = false;
      } else {
        setError((prev: any) => ({...prev, [keyy]: false}));
      }
    });
    return isValid;
  };

  const onPressContinue = () => {
    if (checkError()) {
      console.log({details});
      saveUserDetailsOne();
      // navigator.navigate('UserDetailsTwo');
    }
    // navigator.navigate('UserDetailsTwo');
  };

  const handleChange = (value: any, type: string) => {
    // console.log('value', value, type);
    if (type === 'salaryPercentage' || type === 'months') {
      if (value === 0) {
        setDetails({
          ...details,
          [type]: '',
        });
      } else {
        setDetails({
          ...details,
          [type]: value.toString(),
        });
      }
    } else {
      setDetails({
        ...details,
        [type]: value,
      });
    }
  };

  // const renderBottomSheet = (label: string) => {
  //   const [filteredData, setFilteredData] = useState([]);
  //   const [search, setSearch] = useState('');
  //   const [selected, setSelected] = useState<any>([]);
  //   const handleOnSelect = (item: any) => {
  //     setSelected(item);
  //     handleChange(item, label.toLowerCase());
  //     bottomSheetRef.current?.hide();
  //   };
  //   const _renderItem = useCallback(
  //     ({item, index}: {item: unknown; index: number}) => {
  //       return (
  //         <RenderList
  //           dataArray={filteredData}
  //           item={item}
  //           index={index}
  //           selected={selected}
  //           handleSelectedItems={() => handleOnSelect(item)}
  //         />
  //       );
  //     },
  //     [selected],
  //   );

  //   const EmptyComponent = () => {
  //     return <H1 center>No items to show</H1>;
  //   };
  //   async function getApi(val: string) {
  //     try {
  //       if (label === 'Sector') {
  //         let response = await getSectorApi(val);
  //         setFilteredData(response.data);
  //       } else if (label === 'Companies') {
  //         let response = await getCompanyApi({
  //           sector: details.sector,
  //           search: val,
  //         });
  //         setFilteredData(response.data);
  //       } else {
  //         let response = await getPositionApi(val);
  //         setFilteredData(response.data);
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   }

  //   const handleSearch = (value: string) => {
  //     setSearch(value);
  //     debounce(() => {
  //       !!value && getApi(value);
  //     }, 600);
  //   };
  //   return (
  //     <Column>
  //       <Row>
  //         <H6>{label}</H6>
  //       </Row>

  //       <>
  //         <Spacer />
  //         <BaseInput
  //           label={'Search'}
  //           value={search}
  //           onChangeText={handleSearch}
  //         />
  //       </>
  //       <Spacer medium />
  //       <FlatList
  //         bounces={false}
  //         data={filteredData}
  //         scrollEnabled={false}
  //         renderItem={_renderItem}
  //         ListEmptyComponent={EmptyComponent}
  //         showsVerticalScrollIndicator={false}
  //         keyExtractor={item => JSON.stringify(item?.title)}
  //         contentContainerStyle={[{gap: 10}]}
  //       />
  //     </Column>
  //   );
  // };

  const onSelectSector = (item: string) => {
    handleChange(item, 'sector');
    bottomSheetRef.current?.hide();
  };
  const onSelectCompany = (item: string) => {
    handleChange(item, 'company');
    bottomSheetRef1.current?.hide();
  };
  const onSelectPosition = (item: string) => {
    handleChange(item, 'position');
    bottomSheetRef2.current?.hide();
  };

  return (
    <SafeAreaView style={{...styles.rootContainer}}>
      <NavButton
        onPress={() => {
          if (navigator.canGoBack()) {
            navigator.goBack();
          } else {
            dispatch(logoutUser());
            // firebaseSignout()
            navigator.dispatch(
              CommonActions.reset({
                index: 1,
                routes: [{name: 'AuthStack', params: {screen: 'Login'}}],
              }),
            );
          }
        }}
        marginLeft={normalize(24)}
      />
      <KeyboardAwareScrollView
        keyboardShouldPersistTaps="always"
        contentContainerStyle={{
          paddingHorizontal: 23,
          paddingBottom: 60,
        }}>
        <Spacer />
        {/* <ProgressIndicator step={2} /> */}
        <H1 color={Color.textBlue} bold>
          User Details
        </H1>
        <Spacer small />
        <H7 {...styles.loginDes}>
          Please enter your details to proceed with the application process
        </H7>
        <Column>
          <Spacer />
          <TextInputField
            value={details.sector}
            onIconPress={() => bottomSheetRef?.current?.show()}
            icon={ICONS.dropDown}
            iconStyle={{height: normalize(15), width: normalize(15)}}
            label="Select your sector of work"
            editable={false}
            hitSlop={{top: 10, bottom: 10, left: 300, right: 10}}
            textContainerStyle={{
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: 'space-between',
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <CustomBottomSheet ref={bottomSheetRef} height={vw(500)}>
            <RenderBottomSheet label="Sector" onSelect={onSelectSector} />
          </CustomBottomSheet>
          <Spacer />
          <TextInputField
            value={details.company}
            onIconPress={() => bottomSheetRef1?.current?.show()}
            icon={ICONS.dropDown}
            iconStyle={{height: normalize(15), width: normalize(15)}}
            label="Select your current company"
            editable={false}
            hitSlop={{top: 10, bottom: 10, left: 300, right: 10}}
            textContainerStyle={{
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: 'space-between',
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <CustomBottomSheet ref={bottomSheetRef1} height={vw(500)}>
            <RenderBottomSheet
              label="Company"
              onSelect={onSelectCompany}
              sector={details.sector}
            />
          </CustomBottomSheet>
          <Spacer />
          <TextInputField
            value={details.position}
            onIconPress={() => bottomSheetRef2?.current?.show()}
            icon={ICONS.dropDown}
            iconStyle={{height: normalize(15), width: normalize(15)}}
            label="Select your current role in the company"
            editable={false}
            hitSlop={{top: 10, bottom: 10, left: 300, right: 10}}
            textContainerStyle={{
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: 'space-between',
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <CustomBottomSheet ref={bottomSheetRef2} height={vw(500)}>
            <RenderBottomSheet
              label="Select Role"
              onSelect={onSelectPosition}
            />
          </CustomBottomSheet>
          <Spacer />
          <Column
            borderWidth={1}
            borderColor={
              error.salaryPercentageError ? Color.warningRed : Color.primaryBlue
            }
            padding={10}
            borderRadius={10}>
            <H7 color={Color.textGrey1}>
              Select percentage of your salary to insured
            </H7>
            <Slider
              style={{width: 300, height: 40, alignSelf: 'center'}}
              tapToSeek={true}
              minimumValue={0}
              maximumValue={100}
              onValueChange={val =>
                handleChange(Math.floor(val), 'salaryPercentage')
              }
              thumbTintColor={Color.primaryBlue}
              minimumTrackTintColor={Color.textBlue}
              maximumTrackTintColor={Color.borderGrey}
            />
            <Text style={{textAlign: 'right', color: Color.textBlue}}>
              {!!details.salaryPercentage ? details.salaryPercentage : '0'}%
            </Text>
          </Column>
          <Spacer />
          <Column
            borderWidth={1}
            borderColor={
              error.monthsError ? Color.warningRed : Color.primaryBlue
            }
            padding={10}
            borderRadius={10}>
            <H7 color={Color.textGrey1}>
              Select how many months you want to be insured
            </H7>
            <Slider
              style={{width: 300, height: 40, alignSelf: 'center'}}
              minimumValue={0}
              tapToSeek={true}
              maximumValue={6}
              onValueChange={val => handleChange(Math.floor(val), 'months')}
              thumbTintColor={Color.primaryBlue}
              minimumTrackTintColor={Color.textBlue}
              maximumTrackTintColor={Color.borderGrey}
            />
            <Text style={{textAlign: 'right', color: Color.textBlue}}>
              {!!details.months ? details.months : '0'} Months
            </Text>
          </Column>
        </Column>
      </KeyboardAwareScrollView>
      <KeyboardAvoidingView>
        <Column paddingHorizontal={normalize(24)} paddingBottom={normalize(24)}>
          <BaseButton
            bold
            title="Next"
            paddingHorizontal={24}
            {...styles.baseButton}
            onPress={onPressContinue}
          />
          {!isIOS && <Spacer />}
        </Column>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default UserDetailsOne;

const styles = StyleSheet.create({
  arrowStyle: {
    height: 10,
    width: 10,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: 'red',
  },
  dateView: {
    flexDirection: 'row',
    marginTop: normalize(12),
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: normalize(50),
    borderRadius: 8,
    borderWidth: 1,
  },
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: '#141414',
    lineHeight: normalize(24),
    paddingRight: normalize(6),
    fontFamily: 'CircularStd-Book',
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: normalize(16),
    // marginVertical: normalize(32),
  },
});
