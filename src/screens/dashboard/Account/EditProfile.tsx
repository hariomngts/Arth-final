import { useNavigation } from "@react-navigation/native";
import { ICONS, IMAGES } from "assets";
import { BaseButton } from "components/Button";
import { GeneralHeader } from "components/Header";
import { TextInputField } from "components/Inputs";
import FullScreenLoader from "components/Loader/FullScreen";
import { showErrorToast } from "components/Toast";
import { useDebounce } from "hooks/debounce";
import moment from "moment";
import { Column, H7, H9, Row, Spacer, Svg, Touchable } from "primitives";
import React, { useEffect, useRef, useState } from "react";
import { Image, Platform, ScrollView, StyleSheet } from "react-native";
import DatePicker from "react-native-date-picker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTypedDispatch, useTypedSelector } from "store";
import { uploadMediaAction } from "store/slices/auth/action";
import { getUserAction, updateUserDataAction } from "store/slices/user/action";
import Color from "themes/colors";
import { isIOS, normalize, vh, vw } from "themes/metrics";
import { lauchGallery } from "utils";
import { dateSlashFormat } from "utils/parser";

const EditProfile = () => {
  const navigator = useNavigation<any>();
  const {
    name,
    usernameId,
    bio,
    documents,
    email,
    phoneNumber,
    dob,
    githubUrl,
    gender,
    userId,
  } = useTypedSelector((state) => state.userReducer);

  const initialDetails = useRef<any>({
    name,
    bio,
    dob: moment(dob, "MM/DD/YYYY"),
    phoneNumber,
    email,
    githubUrl,
    gender,
  });

  const [imageId, setImageId] = useState<any>("");
  const [loading, setLoading] = useState(false);
  const [details, setDetails] = useState<any>({
    phoneNumber: "",
    name: "",
    dob: "",
    bio: "",
    email: "",
    githubUrl: "",
    gender: "",
  });

  const [error, setError] = useState({
    phoneError: "",
    nameError: "",
    dobError: "",
    bioError: "",
    emailError: "",
    gitError: "",
    genderError: "",
  });
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [profileImage, setProfileImage] = useState<any>(
    documents[0]?.documentS3Url
  );
  const [errorImage, setErrorImage] = useState(false);
  const [isUserNameAvailable, setIsUserNameAvailable] = useState("");
  const dispatch = useTypedDispatch();
  const newDate = new Date();

  const er = new Date(
    newDate.getFullYear() - 18,
    newDate.getMonth(),
    newDate.getDate()
  );

  const maxDate = er;

  const currentDate = new Date(
    maxDate.getFullYear(),
    maxDate.getMonth(),
    maxDate.getDate()
  );

  useEffect(() => {
    const originalDetails = {
      name,
      bio,
      dob: moment(dob, "MM/DD/YYYY"),
      phoneNumber,
      email,
      githubUrl,
      gender,
    };

    setDetails(originalDetails);
    initialDetails.current = originalDetails;
  }, []);

  const isChanged = () => {
    const current = details;
    const original = initialDetails.current;

    for (const key in original) {
      if (key === "dob") {
        if (!moment(current[key]).isSame(original[key], "day")) return true;
      } else if (current[key] !== original[key]) {
        return true;
      }
    }

    if (imageId && imageId !== documents?.[0]?.documentId) return true;

    return false;
  };

  const { debounce } = useDebounce();
  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  const onPressSaveData = (date: any) => {
    setDetails({ ...details, dob: date });
  };

  const onPressDOB = () => {
    setOpenDatePicker(true);
  };
  useEffect(() => {
    setDetails({
      name,
      bio,
      dob: moment(dob, "MM/DD/YYYY"),
      phoneNumber,
      email,
      githubUrl,
      gender,
    });
  }, []);
  const formattedDate = dateSlashFormat(details?.dob);
  const inputRefs = useRef<any>([]);
  const onChangeBio = (text: string) => {
    handleOnChange(text?.trimStart(), "bio");
  };

  const uploadFile = async (res: any) => {
    console.log("res", res);
    try {
      let path = Platform.OS === "ios" ? res?.sourceURL : res?.path;
      const formData: any = new FormData();
      formData.append("file", {
        uri: path,
        type: res?.mime,
        name: res?.filename,
      });
      console.log("formData", formData, token);
      dispatch(
        uploadMediaAction({
          params: formData,
          success: (response: any) => {
            setImageId(response?.data);
            // handleOnChange(response?.data, 'imageId');
          },
          failure: (res: any) => {
            console.log("res", res);
            showErrorToast({ label: "Error", description: "error.message" });
          },
        })
      );
    } catch (error: any) {
      showErrorToast({ label: "Error", description: error.message });
      console.error("Error uploading file:", error);
    }
  };

  const onPressProfile = () => {
    lauchGallery(
      (res: any) => {
        console.log(res);
        let path = Platform.OS === "ios" ? res?.sourceURL : res?.path;
        const formData: any = new FormData();
        formData.append("file", {
          uri: path,
          type: res?.mime,
          name: res?.filename,
        });

        dispatch(
          uploadMediaAction({
            params: formData,
            success: (response: any) => {
              setImageId(response?.data);
              setProfileImage(path);
            },
            failure: (res: any) => {
              console.log("res", res);
            },
          })
        );
      },
      (err: any) => {
        if (err.message === "File size to big") {
          // showErrorToast({
          //   label: 'Unable To Upload',
          //   description: 'Image is too big. Max file size is upto 5 MB.',
          // });
        }
      }
    );
  };
  const onPressGender = (type: string) => {
    setDetails({ ...details, gender: type });
  };
  const checkError = () => {
    const ab = Object.keys(details);
    let hasError = false;
    ab?.map((value: any) => {
      let keyy = `${value}Error`;
      if (details[value]?.length < 1) {
        hasError = true;
        setError((prev: any) => ({ ...prev, [keyy]: true }));
      } else {
        setError((prev: any) => ({ ...prev, [keyy]: false }));
      }
    });
    return hasError;
  };

  const onPressContinue = () => {
    if (!checkError()) {
      setLoading(true);
      let payload: any = {
        email: email,
        name: details.name,
        dob: formattedDate,
        bio: details.bio,
        gender: details.gender,
        githubUrl: details.githubUrl,
      };
      if (!!imageId) {
        payload.documents = [
          {
            documentId: imageId,
          },
        ];
      }
      dispatch(
        updateUserDataAction({
          params: { ...payload },
          success: (res) => {
            console.log("reeeeeeee", res);

            dispatch(
              getUserAction({
                params: { userId: userId },
                success: () => {
                  setLoading(false), navigator.goBack();
                },
                failure: () => {
                  setLoading(false);
                },
              })
            );

            //
          },
          failure: () => {
            setLoading(false);
          },
        })
      );
    }
    // navigator.navigate('UserDetailsOne');
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <GeneralHeader label="Account Information" />
        <Column paddingHorizontal={normalize(24)} flex={1}>
          <Touchable
            onPress={onPressProfile}
            height={normalize(100)}
            width={normalize(100)}
            borderRadius={normalize(100)}
            backgroundColor={"grey"}
            alignSelf="center"
            overflow="hidden"
          >
            <Image
              source={
                profileImage
                  ? errorImage
                    ? IMAGES.dummyUser
                    : { uri: profileImage }
                  : IMAGES.dummyUser
              }
              style={{ height: "110%", width: "100%" }}
              onError={() => setErrorImage(true)}
            />
          </Touchable>
          <Spacer large />
          <TextInputField
            value={details.name}
            ref={(ref) => {
              inputRefs.current[1] = ref;
            }}
            onIconPress={() => inputRefs.current[1].focus()}
            icon={ICONS.editIcon}
            label="Name"
            onChangeText={(res) => handleOnChange(res, "name")}
            textContainerStyle={{
              backgroundColor: Color.white,
              height: normalize(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.nameError}
          />

          <TextInputField
            value={details.email}
            label="Email"
            editable={false}
            textContainerStyle={{
              marginTop: normalize(16),
              marginBottom: normalize(16),
              height: normalize(60),
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: error.gitError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
          />
          <TextInputField
            value={details.phoneNumber}
            label="Mobile Number"
            editable={false}
            textContainerStyle={{
              marginBottom: normalize(16),
              height: normalize(60),
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: error.phoneError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
          />
          <TextInputField
            value={details.githubUrl}
            label="GitHub Link"
            ref={(ref) => {
              inputRefs.current[2] = ref;
            }}
            onIconPress={() => inputRefs.current[2].focus()}
            icon={ICONS.editIcon}
            onChangeText={(res) => handleOnChange(res, "githubUrl")}
            textContainerStyle={{
              marginBottom: normalize(16),
              height: normalize(60),
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: error.phoneError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
          />
          <TextInputField
            value={details.bio}
            multiline={true}
            maxLength={180}
            label="Bio"
            ref={(ref) => {
              inputRefs.current[3] = ref;
            }}
            onIconPress={() => inputRefs.current[3].focus()}
            icon={ICONS.editIcon}
            onChangeText={onChangeBio}
            style={{
              color: Color.grey,
              marginTop: vh(20),
              flex: 1,
              textAlignVertical: "top",
            }}
            textContainerStyle={{
              marginBottom: normalize(16),
              backgroundColor: Color.white,
              borderWidth: 1,
              borderColor: error.bioError
                ? Color.warningRed
                : Color.primaryBlue,
              height: normalize(120),
            }}
          />
          <Touchable
            {...{
              height: normalize(60),
              backgroundColor: Color.white,
              borderRadius: normalize(9),
              justifyContent: "center",
              paddingHorizontal: 15,
              borderWidth: 1,
            }}
            onPress={onPressDOB}
            borderColor={error.dobError ? Color.warningRed : Color.primaryBlue}
          >
            {details?.dob && (
              <H9
                marginBottom={5}
                color={Color.textBlue}
                fontWeight={"bold"}
                marginTop={-10}
              >
                Date of Birth
              </H9>
            )}
            <H7 color={Color.grey}>
              {details?.dob ? formattedDate : "DD/MM/YYYY"}
            </H7>
            <Svg
              Component={ICONS.editIcon}
              style={{
                height: vw(18),
                width: vw(18),
                position: "absolute",
                right: vw(15),
                top: vh(20),
              }}
            />
          </Touchable>
          <DatePicker
            modal
            mode="date"
            theme="light"
            open={openDatePicker}
            onConfirm={(_date) => {
              setOpenDatePicker(false);
              onPressSaveData(_date);
            }}
            date={details?.dob ? new Date(details?.dob) : new Date(currentDate)}
            maximumDate={maxDate}
            minimumDate={new Date("1910-01-01")}
            onCancel={() => {
              setOpenDatePicker(false);
            }}
          />
          <Spacer />
          <Row
            {...{
              height: normalize(60),
              marginBottom: normalize(16),
              backgroundColor: Color.white,
              borderRadius: normalize(9),
              paddingHorizontal: 15,
              borderWidth: 1,
            }}
            borderColor={error.dobError ? Color.warningRed : Color.primaryBlue}
          >
            <Column flex={0.4}>
              <H9 bold color={Color.textBlue}>
                Gender
              </H9>
              <Row marginTop={normalize(8)}>
                <Touchable
                  flexDirection="row"
                  alignItems="center"
                  onPress={() => onPressGender("male")}
                >
                  <Column
                    {...styles.dotView}
                    backgroundColor={
                      details?.gender === "male" ? Color.textBlue : Color.white
                    }
                    borderColor={
                      details?.gender !== "male" ? Color.primaryBlue : "white"
                    }
                  />
                  <H7 color={Color.midGrey}>Male</H7>
                </Touchable>
                <Touchable
                  onPress={() => onPressGender("female")}
                  flexDirection="row"
                  alignItems="center"
                  marginLeft={normalize(18)}
                >
                  <Column
                    {...styles.dotView}
                    backgroundColor={
                      details?.gender === "female"
                        ? Color.primaryBlue
                        : Color.white
                    }
                    borderColor={
                      details?.gender !== "female" ? Color.primaryBlue : "white"
                    }
                  />
                  <H7 color={Color.midGrey}>Female</H7>
                </Touchable>
              </Row>
            </Column>
          </Row>
        </Column>
      </KeyboardAwareScrollView>
      <Column
        paddingHorizontal={normalize(24)}
        marginTop={normalize(24)}
        paddingBottom={normalize(24)}
      >
        {isChanged() && (
          <BaseButton
            title="Save"
            bold
            paddingHorizontal={24}
            {...styles.baseButton}
            onPress={onPressContinue}
          />
        )}
        {!isIOS && <Spacer />}
      </Column>
      {loading && <FullScreenLoader />}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: Color.white,
  },
  loginDes: {
    color: "#141414",
    lineHeight: normalize(24),
    paddingRight: normalize(12),
    fontFamily: "CircularStd-Book",
  },
  baseButton: {
    fontFamily: "CircularStd-Bold",
    fontSize: normalize(20),
    // marginVertical: normalize(32),
    // backgroundColor: '#70AEE6',
  },

  dotView: {
    height: normalize(12),
    width: normalize(12),
    borderRadius: normalize(50),
    marginRight: 5,
    borderWidth: 1,
  },
});

export default EditProfile;
