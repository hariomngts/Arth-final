import { useNavigation } from "@react-navigation/native";
import { BASE_URL, uploadFile } from "apiServices/apiServices";
import ENDPOINTS from "apiServices/endpoints";
import { postClaimRequest } from "apiServices/modules/claimsApi";
import { ICONS } from "assets";
import axios from "axios";
import { BaseButton } from "components/Button";
import { GeneralHeader } from "components/Header";
import { BaseInput, TextInputField } from "components/Inputs";
import { showErrorToast } from "components/Toast";
import {
  Column,
  H5,
  H6,
  H7,
  Image,
  Row,
  Spacer,
  Svg,
  Touchable,
} from "primitives";
import React, { useCallback, useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import DocumentPicker, { types } from "react-native-document-picker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedSelector } from "store";
import { submitClaimRequest } from "store/slices/claims/action";
import Color from "themes/colors";
import { vh, vw } from "themes/metrics";

const ClaimRequest = () => {
  const navigation: any = useNavigation();
  const { userId } = useTypedSelector((state) => state.userReducer);
  const { token } = useTypedSelector((store) => store.authReducer);
  type DocumentItem = { documentId: any; name: any };
  const [document, setDocument] = useState<DocumentItem[]>([]);
  const [formData, setFormData] = useState({
    reason: "",
    name: "",
    phonenumber: "",
    description: "",
  });
  const [error, setError] = useState<any>({
    reason: false,
    name: false,
    phonenumberrError: false,
    descriptionError: false,
  });
  const validateValues = (value: any) => {
    if (value.length > 0) return false;
  };
  const handleOnChange = (text: string, type: string) => {
    switch (type) {
      case "reason":
        setFormData((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          nameError: validateValues(text),
        }));
        break;
      case "name":
        setFormData((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          holderNameError: validateValues(text),
        }));
        break;
      case "phonenumber":
        setFormData((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          accountNumberError: validateValues(text),
        }));
        break;
      case "description":
        setFormData((prevState: any) => ({
          ...prevState,
          [type]: text,
        }));
        setError((prevState: any) => ({
          ...prevState,
          aadharNumberError: validateValues(text),
        }));
        break;

      default:
        break;
    }
  };

  const uploadFile = async (file: any, id: number) => {
    console.log("uploadFile", file);
    try {
      const formData = new FormData();
      formData.append("file", {
        uri: file?.[0].uri,
        name: file?.[0]?.name,
        type: file?.[0]?.type || 'application/octet-stream', // default type if unknown
      });
      console.log("formData", formData);
      const fullUrl = (BASE_URL + ENDPOINTS.AuthApi.uploadMedia).replace(/([^:]\/)\/+/g, '$1');
      console.log("url", fullUrl);
      const response = await axios.post(fullUrl,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("response", response);
      if (response) {
        let temp = [...document];
        temp.push({ documentId: response?.data, name: file?.[0]?.name });
        setDocument(temp);
      }
      console.log("File uploaded successfully:", response.data, response);
    } catch (error: any) {
      showErrorToast({ label: "Error", description: error.message });
      console.error("Error uploading file:", error);
    }
  };

  /**
   * Open Document picker - (Images & PDF)
   */
  const openPdfPicker = useCallback(async (id: number) => {
    try {
      const file = await DocumentPicker.pick({
        presentationStyle: "fullScreen",
        type: [types.allFiles],
        allowMultiSelection: false,
      });

      console.log("file ", file);
      uploadFile(file, id);
    } catch (error) {
      console.log("Error ~ openPdfPicker", error);
    }
  }, []);

  const dispatch: any = useDispatch();
  const onPresSubmit = () => {
    console.log(formData);
    console.log(document);
    let payload = {
      reason: formData.reason,
      name: formData.name,
      phoneNo: formData.phonenumber,
      description: formData.description,
      user: {
        userId: userId,
      },
      documents: document.map((item: any) => {
        return { documentId: item.documentId };
      }),
    };

    console.log(payload);
    dispatch(
      submitClaimRequest({
        params: payload,
        success: (res) => {
          console.log(res);
          navigation.goBack();
        },
        failure: (err) => {
          console.log(err);
        },
      })
    );
  };
  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Claim Request" />
        <Spacer />
      {/* <Text style={styles.headerText}>Relief Request Request</Text> */}
      <KeyboardAwareScrollView
        contentContainerStyle={styles.innerContainer}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="interactive"
      >
        <H6>Reason of Relief Request</H6>
        <Spacer />
        <TextInputField
          value={formData.reason}
          label="Add the reason of your Relief Request"
          textContainerStyle={{
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: Color.primaryBlue,
            borderRadius: vw(10),
            height: vh(65),
          }}
          onChangeText={(res) => handleOnChange(res, "reason")}
        />
        <Spacer large />
        <H6>Relief Request By</H6>
        <Spacer />
        <TextInputField
          value={formData.name}
          label="Name"
          textContainerStyle={{
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: Color.primaryBlue,
            borderRadius: vw(10),
            marginBottom: vh(18),
            height: vh(65),
          }}
          onChangeText={(res) => handleOnChange(res, "name")}
        />
        <TextInputField
          value={formData.phonenumber}
          label="Phone number"
          keyboardType="numeric"
          maxLength={10}
          textContainerStyle={{
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: Color.primaryBlue,
            borderRadius: vw(10),
            marginBottom: vh(18),
            height: vh(65),
          }}
          onChangeText={(res) => handleOnChange(res, "phonenumber")}
        />
        <TextInputField
          value={formData.description}
          label="Description"
          textContainerStyle={{
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: Color.primaryBlue,
            borderRadius: vw(10),
            marginBottom: vh(18),
            height: vh(65),
          }}
          onChangeText={(res) => handleOnChange(res, "description")}
        />
        <Spacer />
        <H6>Upload Documents </H6>
        <Spacer />
        {document.length > 0 &&
          document.map((item: any, index: number) => {
            return (
              <Row
                {...{
                  backgroundColor: Color.white,
                  borderWidth: 1,
                  borderColor: Color.primaryBlue,
                  borderRadius: vw(10),
                  marginBottom: vh(18),
                  height: vh(65),
                  alignItems: "center",
                  flexDirection: "row",
                  paddingHorizontal: vw(14),
                  gap: vw(10),
                }}
              >
                <Image
                  source={ICONS.pdf}
                  style={{ height: vw(24), width: vw(24) }}
                />
                <Spacer />
                <H6>{item?.name || "documnet"}</H6>
              </Row>
            );
          })}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => openPdfPicker(1)}
          style={{
            backgroundColor: Color.white,
            borderWidth: 1,
            borderColor: Color.primaryBlue,
            borderRadius: vw(10),
            marginBottom: vh(18),
            height: vh(65),
            alignItems: "center",
            flexDirection: "row",
            paddingHorizontal: vw(14),
            gap: vw(10),
          }}
        >
          <Svg
            Component={ICONS.upload_file}
            style={{ height: vw(24), width: vw(24) }}
          />

          <H6 color={Color.grey}>Upload Documents</H6>
        </TouchableOpacity>

        {/* <BaseInput
          editable={false}
          isPng
          onChangeText={res => handleOnChange(res, 'name')}
          leftIcon={document.name ? ICONS.pdf : ''}
          value={document.doc3.name || ''}
          placeholder={'Please submit payslip* of last organistion'}
          style={{fontSize: 12}}
          textContainerStyle={{
            marginTop: vw(16),
            width: '78%',
            borderColor:
              // error.nameError
              //   ? Color.warningRed
              //   :
              Color.primaryBlue,
          }}
        /> */}
      </KeyboardAwareScrollView>
      <Column
        paddingHorizontal={vw(24)}
        paddingBottom={Platform.OS === "ios" ? vh(0) : vh(24)}
      >
        <BaseButton
          title="Submit"
          fontSize={vw(20)}
          bold
          // onPress={onPresSubmit}
          onPress={() => {
            if (
              formData.reason &&
              formData.name &&
              formData.phonenumber &&
              formData.description
              // document.length > 0
            ) {
              navigation.navigate(SCREEN_NAMES.CommonStack, {
                screen: SCREEN_NAMES.ClaimRequestSubmit,
              });
            } else {
              showErrorToast({
                label: "Error",
                description: "Please fill all the fields and upload documents",
              });
            }
          }}
        />
      </Column>
    </SafeAreaView>
  );
};

export default ClaimRequest;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  innerContainer: {
    paddingHorizontal: vw(23),
    flexGrow: 1,
  },
  headerText: {
    fontSize: vw(28),
    fontWeight: "600",
    marginLeft: vw(23),
  },
});
