import {useNavigation, useRoute} from '@react-navigation/native';
import {saveCtcDetailsAPi} from 'apiServices/modules/authApi';
import {BaseButton, NavButton} from 'components/Button';
import {BaseInput} from 'components/Inputs';
import ProgressIndicator from 'components/ProgressIndicator';
import {showSuccessToast} from 'components/Toast';
import {Column, H3, H7, H9, Spacer, Touchable} from 'primitives';
import React, {useState} from 'react';
import {Alert, SafeAreaView} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useSelector} from 'react-redux';
import {SCREEN_NAMES} from 'router/ScreenNames';
import Color from 'themes/colors';
import {isIOS, normalize} from 'themes/metrics';
import {dateSlashFormat} from 'utils/parser';

const UserDetailsTwo = () => {
  const navigation: any = useNavigation();
  const routeParams = useRoute<any>()?.params;
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [currentDatePicker, setCurrentDatePicker] = useState('');
  const {policies} = useSelector((state: any) => state.userReducer);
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
  const [details, setDetails] = useState<any>({
    currentCTS: '',
    currentOrg: '',
    lastOrgName: '',
    lastOrgCTC: '',
    lastPromoted: '',
    currentJobLoc: '',
  });
  const [error, setError] = useState({
    currentCTSError: '',
    currentOrgError: '',
    lastOrgNameError: '',
    lastOrgCTCError: '',
    lastPromotedError: '',
    currentJobLocError: '',
  });

  const saveCtcDetails = async () => {
    let payload = {
      current_ctc: details.currentCTS,
      time: details.currentOrg,
      lastOrgName: details.lastOrgName,
      lastOrgCtc: details.lastOrgCTC,
      dateLastPromoted: details.lastPromoted,
      currentJobLocation: details.currentJobLoc,
      policyProof: {
        policyProofId: routeParams.policyProofId,
      },
    };
    try {
      const response = await saveCtcDetailsAPi(payload);
      if (response.data) {
        showSuccessToast({
          label: 'Success',
          description: 'Details saved successfully!',
        });
        navigation.navigate(SCREEN_NAMES.EpfDetails, {
          ctcId: response?.data?.ctcId,
        });
      }
    } catch (error) {}
  };
  const onPressSaveData = (date: any, key: string) => {
    setDetails({...details, currentOrg: date});
  };
  const onPressDatePicker = (type: string) => {
    setCurrentDatePicker(type);
    setOpenDatePicker(true);
  };

  const validateValues = (value: any) => {
    if (value.length > 0) return false;
  };

  const handleOnChange = (text: string, type: string) => {
    switch (type) {
      case 'currentCTS':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          currentCTSError: validateValues(text),
        }));
        break;
      case 'currentOrg':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          currentOrgError: validateValues(text),
        }));
        break;
      case 'lastOrgName':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          lastOrgNameError: validateValues(text),
        }));
        break;
      case 'lastOrgCTC':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          lastOrgCTCError: validateValues(text),
        }));
        break;
      case 'lastPromoted':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          lastPromotedError: validateValues(text),
        }));
        break;
      case 'currentJobLoc':
        setDetails((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          currentJobLocError: validateValues(text),
        }));
        break;

      default:
        break;
    }
  };

  const checkError = () => {
    const ab = Object.keys(details);
    let hasError = false;
    ab?.map((value: any) => {
      let keyy = `${value}Error`;
      if (details[value].length < 1) {
        hasError = true;
        setError((prev: any) => ({...prev, [keyy]: true}));
      }
    });
    return hasError;
  };

  const onPressContinue = () => {
    if (!checkError()) {
      saveCtcDetails();
      // navigation.navigate('EpfDetails');
    }
  };

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <KeyboardAwareScrollView
        contentContainerStyle={{paddingHorizontal: normalize(20)}}>
        <NavButton onPress={() => navigation.goBack()} />
        <ProgressIndicator step={1} />
        <Spacer large />
        <H3>{'User Details'}</H3>
        <Spacer />
        <H7 light>
          {' Please enter your details to proceed with the application process'}
        </H7>
        <BaseInput
          onChangeText={res => handleOnChange(res, 'currentCTS')}
          value={details.currentCTS}
          placeholder={'Enter your current CTC'}
          keyboardType="numeric"
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.currentCTSError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        />
        {/* <BaseInput
          onChangeText={res => handleOnChange(res, 'currentOrg')}
          value={details.currentOrg}
          placeholder={
            'Enter the time since you were employed in your Current Organization'
          }
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.currentOrgError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        /> */}
        <Touchable
          {...{
            height: normalize(60),
            marginTop: normalize(16),
            backgroundColor: Color.white,
            borderRadius: normalize(16),
            justifyContent: 'center',
            paddingHorizontal: 15,
            borderWidth: 1,
          }}
          onPress={() => onPressDatePicker('currentOrg')}
          borderColor={
            error.currentOrgError ? Color.warningRed : Color.primaryBlue
          }>
          {/* {details?.currentOrg && ( */}
          <H9 marginBottom={5} color={'grey'} marginTop={-10}>
            Date of joining in Current Organization
          </H9>
          {/* )} */}
          <H7 color={details?.currentOrg ? 'blue' : 'grey'}>
            {details?.currentOrg ? details?.currentOrg : 'DD/MM/YYYY'}
          </H7>
        </Touchable>
        <DatePicker
          modal
          mode="date"
          theme="light"
          open={openDatePicker}
          onConfirm={_date => {
            setOpenDatePicker(false);
            let formattedDate = dateSlashFormat(_date);
            handleOnChange(formattedDate, currentDatePicker);
          }}
          date={
            // details?.currentOrg
            //   ? new Date(details?.currentOrg)
            //   :
            new Date(currentDate)
          }
          maximumDate={maxDate}
          minimumDate={new Date('1910-01-01')}
          onCancel={() => {
            // setCurrentDatePicker('');
            setOpenDatePicker(false);
          }}
        />
        <BaseInput
          value={details.lastOrgName}
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.lastOrgNameError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          placeholder={'Enter your last Organization name'}
          onChangeText={res => handleOnChange(res, 'lastOrgName')}
        />
        <BaseInput
          value={details.lastOrgCTC}
          style={{color: 'blue', fontSize: 12}}
          keyboardType="numeric"
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.lastOrgCTCError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          placeholder={'Enter your last Organization CTC'}
          onChangeText={res => handleOnChange(res, 'lastOrgCTC')}
        />
        {/* <BaseInput
          onChangeText={res => handleOnChange(res, 'lastPromoted')}
          value={details.lastPromoted}
          placeholder={'Enter the date you were last prompted'}
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.lastPromotedError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        /> */}
        <Touchable
          {...{
            height: normalize(60),
            marginTop: normalize(16),
            backgroundColor: Color.white,
            borderRadius: normalize(16),
            justifyContent: 'center',
            paddingHorizontal: 15,
            borderWidth: 1,
          }}
          onPress={() => onPressDatePicker('lastPromoted')}
          borderColor={
            error.currentOrgError ? Color.warningRed : Color.primaryBlue
          }>
          {/* {details?.lastPromoted && ( */}
          <H9 marginBottom={5} color={'grey'} marginTop={-10}>
            Date you were last prompted
          </H9>
          {/* )} */}
          <H7 color={details?.lastPromoted ? 'blue' : 'grey'}>
            {details?.lastPromoted ? details?.lastPromoted : 'DD/MM/YYYY'}
          </H7>
        </Touchable>
        <BaseInput
          value={details.currentJobLoc}
          style={{color: 'blue', fontSize: 12}}
          textContainerStyle={{
            marginTop: normalize(16),
            borderColor: error.currentJobLocError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          onChangeText={res => handleOnChange(res, 'currentJobLoc')}
          placeholder={'Enter the current job location (or remote)'}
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

export default UserDetailsTwo;
