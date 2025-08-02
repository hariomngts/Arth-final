import {useNavigation, useRoute} from '@react-navigation/native';
import {saveEpfDetailsAPi} from 'apiServices/modules/authApi';
import {BaseButton, NavButton} from 'components/Button';
import BaseInput from 'components/Inputs/BaseInput';
import ProgressIndicator from 'components/ProgressIndicator';
import {Column, H3, H7, H9, Row, Spacer, Touchable} from 'primitives';
import React, {useState} from 'react';
import {SafeAreaView} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSelector} from 'react-redux';
import {SCREEN_NAMES} from 'router/ScreenNames';
import Color from 'themes/colors';
import {isIOS, normalize} from 'themes/metrics';
import {dateSlashFormat} from 'utils/parser';

import styles from './styles';

const EpfDetails = () => {
  const navigation: any = useNavigation();
  const routeParams = useRoute<any>()?.params;
  // console.log('routeParams===', routeParams);
  const {policies} = useSelector((state: any) => state.userReducer);
  const [details, setDetails] = useState<any>({
    name: '',
    holderName: '',
    accountNumber: '',
    aadharNumber: '',
    ifsc: '',
    dob: '',
    gender: 'male',
  });
  const [error, setError] = useState<any>({
    nameError: false,
    holderNameError: false,
    accountNumberError: false,
    aadharNumberError: false,
    ifscError: false,
    dobError: false,
  });

  // console.log('errorerrorerror', error);

  const checkError = () => {
    let isValid = true;
    const ab = Object.keys(details);
    ab?.map((value: any) => {
      let keyy = `${value}Error`;
      if (details[value].length < 1) {
        console.log('value', value);
        setError((prev: any) => ({...prev, [keyy]: true}));
        isValid = false;
      }
    });
    return isValid;
  };

  const onPressContinue = () => {
    if (checkError()) {
      saveEpfDetails();
    }
    // navigation.navigate('DocumentDetail');
  };

  const newDate = new Date();

  const er = new Date(
    newDate.getFullYear() - 18,
    newDate.getMonth(),
    newDate.getDate(),
  );

  const maxDate = er;

  const currentDate = new Date(
    maxDate.getFullYear(),
    maxDate.getMonth(),
    maxDate.getDate(),
  );

  // console.log('>>>>>>>>', details);

  const validateValues = (value: any) => {
    if (value.length > 0) return false;
  };

  const handleOnChange = (text: string, type: string) => {
    switch (type) {
      case 'name':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          nameError: validateValues(text),
        }));
        break;
      case 'holderName':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          holderNameError: validateValues(text),
        }));
        break;
      case 'accountNumber':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          accountNumberError: validateValues(text),
        }));
        break;
      case 'aadharNumber':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          aadharNumberError: validateValues(text),
        }));
        break;
      case 'ifsc':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          ifscError: validateValues(text),
        }));
        break;

      default:
        break;
    }
  };

  const saveEpfDetails = async () => {
    let payload = {
      name: details.name,
      gender: details.gender,
      accountHolderName: details.holderName,
      bankAccountNumber: details.accountNumber,
      dob: formattedDate,
      adhaarNumber: details.aadharNumber,
      bankIfsc: details.ifsc,
      ctcDetails: {
        ctcId: routeParams.ctcId,
      },
    };
    try {
      const response = await saveEpfDetailsAPi(payload);
      if (response.data) {
        navigation.navigate(SCREEN_NAMES.DocumentDetail, {
          policyProofId: response?.data?.policyProofId,
        });
      }
    } catch (error) {}
  };

  const onPressGender = (type: string) => {
    setDetails({...details, gender: type});
  };

  const [openDatePicker, setOpenDatePicker] = useState(false);

  const onPressDOB = () => {
    setOpenDatePicker(true);
  };

  const onPressSaveData = (date: any) => {
    setDetails({
      ...details,
      dob: date,
    });
    setError({...error, dobError: false});
  };

  const formattedDate = dateSlashFormat(details?.dob);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <KeyboardAwareScrollView
        contentContainerStyle={{paddingHorizontal: normalize(20)}}>
        <NavButton onPress={() => navigation.goBack()} />
        <ProgressIndicator step={2} />
        <Spacer large />
        <H3>EPF Details</H3>
        <Spacer />
        <H7 light>Enter your Employee Provident Fund Details</H7>
        <Spacer />
        <BaseInput
          onChangeText={res => handleOnChange(res, 'name')}
          value={details.name}
          placeholder={'Enter your name'}
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.nameError ? Color.warningRed : Color.primaryBlue,
          }}
        />
        <Spacer />
        <Row justifyContent="space-between" flex={1}>
          <Column flex={0.4}>
            <H9 bold color={Color.textBlue}>
              Gender
            </H9>
            <Row marginTop={normalize(20)}>
              <Touchable
                flexDirection="row"
                alignItems="center"
                onPress={() => onPressGender('male')}>
                <Column
                  {...styles.dotView}
                  backgroundColor={
                    details?.gender === 'male' ? Color.textBlue : Color.white
                  }
                  borderColor={
                    details?.gender !== 'male' ? Color.primaryBlue : 'white'
                  }
                />
                <H9 color={Color.midGrey}>Male</H9>
              </Touchable>
              <Touchable
                onPress={() => onPressGender('female')}
                flexDirection="row"
                alignItems="center"
                marginLeft={normalize(18)}>
                <Column
                  {...styles.dotView}
                  backgroundColor={
                    details?.gender === 'female'
                      ? Color.primaryBlue
                      : Color.white
                  }
                  borderColor={
                    details?.gender !== 'female' ? Color.primaryBlue : 'white'
                  }
                />
                <H9 color={Color.midGrey}>Female</H9>
              </Touchable>
            </Row>
          </Column>
          <Column flex={0.6}>
            <H9 bold color={Color.textBlue}>
              Date of Birth
            </H9>
            <Touchable
              {...styles.dateView}
              onPress={onPressDOB}
              borderColor={
                error.dobError ? Color.warningRed : Color.primaryBlue
              }>
              <H7 color={details?.dob ? Color.textGrey1 : 'grey'}>
                {details?.dob ? formattedDate : 'DD/MM/YYYY'}
              </H7>
            </Touchable>
          </Column>
        </Row>
        <DatePicker
          modal
          mode="date"
          theme="light"
          open={openDatePicker}
          onDateChange={date => {
            console.log('date', date);
          }}
          onConfirm={_date => {
            setOpenDatePicker(false);
            onPressSaveData(_date);
          }}
          date={details?.dob ? new Date(details?.dob) : new Date(currentDate)}
          maximumDate={maxDate}
          minimumDate={new Date('1910-01-01')}
          onCancel={() => {
            setOpenDatePicker(false);
          }}
        />
        <BaseInput
          onChangeText={res => handleOnChange(res, 'holderName')}
          value={details.holderName}
          placeholder={'Account Holder Name'}
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.holderNameError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        />
        <BaseInput
          value={details.accountNumber}
          style={{color: 'blue', fontSize: 12}}
          keyboardType="numeric"
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.accountNumberError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          placeholder={'Bank Account Number'}
          onChangeText={res => handleOnChange(res, 'accountNumber')}
        />
        <BaseInput
          value={details.aadharNumber}
          style={{color: 'blue', fontSize: 12}}
          keyboardType="numeric"
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.aadharNumberError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          placeholder={'Aadhar Number'}
          onChangeText={res => handleOnChange(res, 'aadharNumber')}
        />
        <BaseInput
          onChangeText={res => handleOnChange(res, 'ifsc')}
          value={details.ifsc} 
          placeholder={'Bank IFSC'}
          autoCapitalize="characters"
          keyboardType="default"
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.ifscError ? Color.warningRed : Color.primaryBlue,
          }}
        />
      </KeyboardAwareScrollView>
      <Column paddingHorizontal={normalize(24)} paddingVertical={normalize(16)}>
        <BaseButton
          bold
          title="Next"
          paddingHorizontal={24}
          onPress={onPressContinue}
        />
        {!isIOS && <Spacer />}
      </Column>
    </SafeAreaView>
  );
};

export default EpfDetails;
