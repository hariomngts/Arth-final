import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {TextInputField} from 'components/Inputs';
import {Column} from 'primitives';
import React, {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {SafeAreaView} from 'react-native-safe-area-context';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const ReportIssue = () => {
  const inputRefs = useRef<any>([]);
  const [error, setError] = useState({
    nameError: '',
    emailError: '',
    messageError: '',
    questionError: '',
    phoneNumberError: '',
  });
  const [details, setDetails] = useState<any>({
    name: '',
    email: '',
    question: '',
    message: '',
    phoneNumber: '',
  });
  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label={'Report Issue'} />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.container}
        bounces={false}>
        <TextInputField
          value={details.question}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          label="How can we help you?*"
          onChangeText={res => handleOnChange(res, 'question')}
          textContainerStyle={{
            marginBottom: vw(20),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: error.questionError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={error.questionError}
        />
        <TextInputField
          value={details.name}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          label="Name"
          onChangeText={res => handleOnChange(res, 'name')}
          textContainerStyle={{
            marginBottom: vw(20),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: error.nameError ? Color.warningRed : Color.primaryBlue,
          }}
          errorText={error.nameError}
        />
        <TextInputField
          value={details.email}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          label="email"
          onChangeText={res => handleOnChange(res, 'email')}
          textContainerStyle={{
            marginBottom: vw(20),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: error.emailError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={error.emailError}
        />
        <TextInputField
          value={details.phoneNumber}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          label="Phone number*"
          onChangeText={res => handleOnChange(res, 'phoneNumber')}
          textContainerStyle={{
            marginBottom: vw(20),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
            borderColor: error.phoneNumberError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
          errorText={error.phoneNumberError}
        />
        <TextInputField
          value={details.message}
          multiline={true}
          maxLength={400}
          label="Message*"
          onChangeText={res => handleOnChange(res, 'message')}
          style={{color: Color.grey, fontSize: vw(16), marginTop: vw(20)}}
          textContainerStyle={{
            marginBottom: vw(16),
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: error.messageError
              ? Color.warningRed
              : Color.primaryBlue,
            height: vw(150),
            paddingRight: vw(20),
          }}
        />
      </KeyboardAwareScrollView>
      <Column marginBottom={vw(20)} paddingHorizontal={vw(20)}>
        <BaseButton
          title="Send Message"
          bold
          fontSize={vw(18)}
          onPress={() => {}}
        />
      </Column>
    </SafeAreaView>
  );
};

export default ReportIssue;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  container: {
    paddingTop: vw(20),
    flexGrow: 1,
    paddingHorizontal: vw(20),
  },
});
