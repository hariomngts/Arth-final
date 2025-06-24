import {BaseButton} from 'components/Button';
import CustomTextInput from 'components/CustomTextInput';
import {TextInputField} from 'components/Inputs';
import {Column, H6} from 'primitives';
import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const AddQualification = ({addQualification}: any) => {
  const [details, setDetails] = useState<any>({
    schoolName: '',
    duration: '',
    degreeName: '',
    grade: '',
  });
  const onPresSave = () => {
    addQualification(details);
  };
  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  return (
    <View>
      <H6 medium alignSelf="center">
        Add Qualification
      </H6>
      <Column gap={vw(15)} marginTop={vw(20)}>
        <TextInputField
          value={details.schoolName}
          placeholderTextColor={Color.grey8}
          label="Add the school Name"
          placeholder="Enter name of the school"
          onChangeText={res => handleOnChange(res, 'schoolName')}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
        />
        <TextInputField
          value={details.degreeName}
          placeholderTextColor={Color.grey8}
          label="Add name of Qualification"
          placeholder="Enter the title of degree, certification or diploma"
          onChangeText={res => handleOnChange(res, 'degreeName')}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
        />
        <TextInputField
          value={details.grade}
          placeholderTextColor={Color.grey8}
          label="Grade"
          placeholder="Enter the grade achieved"
          onChangeText={res => handleOnChange(res, 'grade')}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
        />
        <TextInputField
          value={details.duration}
          placeholderTextColor={Color.grey8}
          label="Duration of study"
          placeholder="Enter duration of study"
          onChangeText={res => handleOnChange(res, 'duration')}
          textContainerStyle={{
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
        />
      </Column>
      <Column marginTop={vw(40)}>
        <BaseButton title="Save" onPress={onPresSave} />
      </Column>
    </View>
  );
};

export default AddQualification;

const styles = StyleSheet.create({});
