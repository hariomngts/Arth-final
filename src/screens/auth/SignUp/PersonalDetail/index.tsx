import {useNavigation} from '@react-navigation/native';
import {IMAGES} from 'assets';
import {BaseButton} from 'components/Button';
import {TextInputField} from 'components/Inputs';
import {showErrorToast, showSuccessToast} from 'components/Toast';
import {useDebounce} from 'hooks/debounce';
import {
  Column,
  H6,
  H7,
  H8,
  H9,
  ScrollView,
  Spacer,
  Touchable,
} from 'primitives';
import React, {useState} from 'react';
import {Image, Platform, StyleSheet, Text, View} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {useTypedDispatch, useTypedSelector} from 'store';
import {checkUserNameAction, uploadMediaAction} from 'store/slices/auth/action';
import {setUserBasicDetailAction} from 'store/slices/user/action';
import {setUserDetails} from 'store/slices/user/userSlice';
import Color from 'themes/colors';
import {normalize, vh, vw} from 'themes/metrics';
import {lauchGallery} from 'utils';
import {dateSlashFormat} from 'utils/parser';
import {isIOS} from 'utils/platform';

const PersonalDetail = () => {
  const navigator = useNavigation<any>();
  const {token} = useTypedSelector(store => store.authReducer);
  const [details, setDetails] = useState<any>({
    userName: '',
    name: '',
    dob: '',
    bio: '',
    gitProfile: '',
  });
  const [error, setError] = useState({
    userNameError: '',
    nameError: '',
    dobError: '',
    bioError: '',
    gitProfileError: '',
  });
  const {email, phone} = useTypedSelector(state => state.userReducer);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [profileImage, setProfileImage] = useState<any>('');
  const [isUserNameAvailable, setIsUserNameAvailable] = useState('');
  const [imageId, setImageId] = useState<any>('');
  const dispatch = useTypedDispatch();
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
  const {debounce} = useDebounce();
  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  const onPressSaveData = (date: any) => {
    setDetails({...details, dob: date});
  };

  const onPressDOB = () => {
    setOpenDatePicker(true);
  };

  const formattedDate = dateSlashFormat(details?.dob);

  const onChangeBio = (text: string) => {
    handleOnChange(text?.trimStart(), 'bio');
  };

  const onChangeUserName = (text: string) => {
    debounce(() => {
      !!text &&
        dispatch(
          checkUserNameAction({
            params: {usernameId: text},
            success: res => {
              console.log(res);
              setIsUserNameAvailable('');
            },
            failure: res => {
              setIsUserNameAvailable('UserId Not Available!');
            },
          }),
        );
    }, 600);
    handleOnChange(text?.trimStart(), 'userName');
  };

  const uploadFile = async (res: any) => {
    console.log('res', res);
    try {
      let path = Platform.OS === 'ios' ? res?.sourceURL : res?.path;
      const formData: any = new FormData();
      formData.append('file', {
        uri: path,
        type: res?.mime,
        name: res?.filename,
      });
      console.log('formData', formData, token);
      dispatch(
        uploadMediaAction({
          params: formData,
          success: (response: any) => {
            setImageId(response?.data);
            // handleOnChange(response?.data, 'imageId');
          },
          failure: (res: any) => {
            console.log('res', res);
            showErrorToast({label: 'Error', description: 'error.message'});
          },
        }),
      );
    } catch (error: any) {
      showErrorToast({label: 'Error', description: error.message});
      console.error('Error uploading file:', error);
    }
  };

  const onPressProfile = () => {
    lauchGallery(
      (response: any) => {
        console.log(response);
        uploadFile(response);
        setProfileImage(response.sourceURL);
      },
      (err: any) => {
        if (err.message === 'File size to big') {
          showErrorToast({
            label: 'Unable To Upload',
            description: 'Image is too big. Max file size is upto 5 MB.',
          });
        }
      },
    );
  };

  const checkError = () => {
    const ab = Object.keys(details);
    let hasError = false;
    ab?.map((value: any) => {
      let keyy = `${value}Error`;
      if (details[value].length < 1) {
        hasError = true;
        setError((prev: any) => ({...prev, [keyy]: true}));
      } else {
        setError((prev: any) => ({...prev, [keyy]: false}));
      }
    });
    return hasError;
  };

  console.log('imageId=====', imageId);

  const onPressContinue = () => {
    let payload = {
      phone: phone,
      bio: details.bio,
      dob: formattedDate,
      name: details.name,
      email: email?.toLowerCase(),
      usernameId: details.userName,
      githubUrl: details.gitProfile,
    };
    if (!!imageId) {
      payload.documents = [
        {
          documentId: imageId,
        },
      ];
    }
    if (!checkError()) {
      dispatch(
        setUserBasicDetailAction({
          params: {...payload},
          success: res => {
            console.log('reeeeeeee', res);
            dispatch(
              setUserDetails({
                bio: res.bio,
                dob: res.dob,
                name: res.name,
                email: res.email,
                userId: res.userId,
                image: res.profileUrl,
                policies: res.policies,
                phone: res.phoneNumber,
                usernameId: res.usernameId,
              }),
            );

            navigator.navigate('UserDetailsOne');
          },
          failure: err => {},
        }),
      );
    }
    // navigator.navigate('UserDetailsOne');
  };
  return (
    <ScrollView>
      <View style={{flex: 1, paddingTop: normalize(60)}}>
        <Column paddingHorizontal={normalize(24)} flex={1}>
          <Touchable
            onPress={onPressProfile}
            height={normalize(200)}
            width={normalize(200)}
            borderRadius={normalize(100)}
            backgroundColor={'red'}
            alignSelf="center"
            overflow="hidden">
            <Image
              source={!!imageId ? {uri: profileImage} : IMAGES.landingTwo}
              style={{height: '110%', width: '100%'}}
            />
          </Touchable>
          <Spacer large />
          <TextInputField
            value={details.name}
            label="Enter your name"
            autoCapitalize='on'
            onChangeText={res => handleOnChange(res, 'name')}
            style={{color: 'black', marginTop: vh(10)}}
            textContainerStyle={{
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: Color.primaryBlue,
              borderRadius: vw(10),
              marginBottom: vh(18),
              height: vh(60),
            }}
            errorText={error.nameError}
          />
          <TextInputField
            value={details.userName}
            label="Enter unique user id"
            onChangeText={onChangeUserName}
            style={{color: 'black', marginTop: vh(10)}}
            textContainerStyle={{
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: Color.primaryBlue,
              borderRadius: vw(10),
              marginBottom: vh(18),
              height: vh(65),
            }}
          />
          {!!isUserNameAvailable && (
            <H8 color="red" marginLeft={vw(10)} marginTop={vh(5)}>
              {isUserNameAvailable}
            </H8>
          )}
          <TextInputField
            value={details.gitProfile}
            label="Enter your github profile link"
            onChangeText={res => handleOnChange(res, 'gitProfile')}
            style={{color: 'black', marginTop: vh(10)}}
            textContainerStyle={{
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: Color.primaryBlue,
              borderRadius: vw(10),
              marginBottom: vh(18),
              height: vh(65),
            }}
          />

          <Touchable
            {...{
              height: normalize(60),
              backgroundColor: Color.white,
              borderRadius: normalize(16),
              justifyContent: 'center',
              paddingHorizontal: 15,
              borderWidth: 1,
            }}
            onPress={onPressDOB}
            borderColor={error.dobError ? Color.warningRed : Color.primaryBlue}>
            {details?.dob && (
              <H9 marginBottom={5} color={Color.textBlue} marginTop={-10}>
                Date of Birth
              </H9>
            )}
            <H7 color={details?.dob ? 'black' : 'grey'}>
              {details?.dob ? formattedDate : 'DD/MM/YYYY'}
            </H7>
          </Touchable>
          <DatePicker
            modal
            mode="date"
            theme="light"
            open={openDatePicker}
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
          <Spacer />
          <TextInputField
            value={details.bio}
            multiline={true}
            maxLength={400}
            label="Enter your bio"
            onChangeText={onChangeBio}
            style={{color: 'black', marginTop: vh(20)}}
            textContainerStyle={{
              marginBottom: normalize(16),
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: error.bioError
                ? Color.warningRed
                : Color.primaryBlue,
              height: normalize(120),
              paddingRight: vw(20),
            }}
          />
        </Column>
        <Column paddingHorizontal={normalize(24)} paddingBottom={normalize(24)}>
          <BaseButton
            title="Continue"
            paddingHorizontal={24}
            {...styles.baseButton}
            onPress={onPressContinue}
          />
          {!isIOS && <Spacer />}
        </Column>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: '#141414',
    lineHeight: normalize(24),
    paddingRight: normalize(12),
    fontFamily: 'CircularStd-Book',
  },
  baseButton: {
    fontFamily: 'CircularStd-Bold',
    fontSize: normalize(16),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },
});

export default PersonalDetail;
