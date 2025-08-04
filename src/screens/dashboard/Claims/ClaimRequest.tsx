import { useNavigation } from "@react-navigation/native";
import { BASE_URL, uploadFile } from "apiServices/apiServices";
import ENDPOINTS from "apiServices/endpoints";
import { postClaimRequest } from "apiServices/modules/claimsApi";
import { ICONS } from "assets";
import axios from "axios";
import { BaseButton } from "components/Button";
import { GeneralHeader } from "components/Header";
import { BaseInput, TextInputField } from "components/Inputs";
import { showErrorToast, showSuccessToast } from "components/Toast";
import { CaretDownIcon, XIcon } from "phosphor-react-native";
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
  FlatList,
  Modal,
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

const plansData = ["GOLD", "SILVER", "PLATINUM"];

const ClaimRequest = () => {
  const navigation: any = useNavigation();
  const { userId } = useTypedSelector((state) => state.userReducer);
  const { token } = useTypedSelector((store) => store.authReducer);
  const [submitLoading, setSubmitLoading] = useState(false)
  const [showNameDropdown, setShowNameDropdown] = useState(false);
  const [preferredName, setPreferredName] = useState('');
  const dispatch: any = useDispatch();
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
  const validateValues = (value: string) => value.trim().length === 0;

  const handleNameSelect = (selected: string) => {
    setFormData((prev) => ({
      ...prev,
      name: selected,
    }));
    setShowNameDropdown(false);
  };
  // const handleOnChange = (text: string, type: string) => {
  //   switch (type) {
  //     case "reason":
  //       setFormData((prevState: any) => ({
  //         ...prevState,
  //         [type]: text,
  //       }));
  //       setError((prevState: any) => ({
  //         ...prevState,
  //         nameError: validateValues(text),
  //       }));
  //       break;
  //     case "name":
  //       setFormData((prevState: any) => ({
  //         ...prevState,
  //         [type]: text,
  //       }));
  //       setError((prevState: any) => ({
  //         ...prevState,
  //         holderNameError: validateValues(text),
  //       }));
  //       break;
  //     case "phonenumber":
  //       setFormData((prevState: any) => ({
  //         ...prevState,
  //         [type]: text, 
  //       }));
  //       setError((prevState: any) => ({
  //         ...prevState,
  //         accountNumberError: validateValues(text),
  //       }));
  //       break;
  //     case "description":
  //       setFormData((prevState: any) => ({
  //         ...prevState,
  //         [type]: text,
  //       }));
  //       setError((prevState: any) => ({
  //         ...prevState,
  //         aadharNumberError: validateValues(text),
  //       }));
  //       break;

  //     default:
  //       break;
  //   }
  // };

  const handleOnChange = (text: string, type: keyof typeof formData) => {
    setFormData((prev) => ({ ...prev, [type]: text }));
    const keyMap: any = {
      reason: "reasonError",
      name: "nameError",
      phonenumber: "phonenumberError",
      description: "descriptionError",
    };
    setError((prev: any) => ({
      ...prev,
      [keyMap[type]]: validateValues(text),
    }));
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
      if (response?.data) {
        const uploadedDoc = {
          documentId: response.data,
          name: file?.[0]?.name,
        };

        setDocument((prevDocs) => [...prevDocs, uploadedDoc]);

        showSuccessToast({
          label: "Success",
          description: "File uploaded successfully",
        });
      }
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

    setSubmitLoading(true)

    console.log(payload);
    dispatch(
      submitClaimRequest({
        params: payload,
        success: (res) => {
          console.log(res);
          navigation.goBack();
          setSubmitLoading(false)
        },
        failure: (err) => {
          console.log(err);
          setSubmitLoading(false)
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
        <TouchableOpacity
          style={styles.dropdownContainer}
          onPress={() => setShowNameDropdown(true)}
        >
          <Text
            style={[
              styles.dropdownText,
              !formData.name && styles.dropdownPlaceholder,
            ]}
          >
            {formData.name || "Select your claim type"}
          </Text>
          <CaretDownIcon size={20} color={"#737373"} />
        </TouchableOpacity>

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
          maxLength={500}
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
                {/* <Spacer /> */}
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
          title={submitLoading ? 'Submiting...' : 'Submit'}
          fontSize={vw(20)}
          bold
          onPress={onPresSubmit}

        />
      </Column>


      {/* Name Dropdown Modal */}
      <Modal
        visible={showNameDropdown}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNameDropdown(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dropdownModal}>
            <View style={styles.dropdownHeader}>
              <Text style={styles.dropdownTitle}>Select Language</Text>
              <TouchableOpacity onPress={() => setShowNameDropdown(false)}>
                <XIcon size={24} color={"#000"} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={plansData}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.languageOption}
                  onPress={() => handleNameSelect(item)}
                >
                  <Text style={[
                    styles.languageText,
                    formData.name === item && styles.selectedLanguageText
                  ]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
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
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#000",
    backgroundColor: Color.white,
    borderWidth: 1,
    borderColor: Color.primaryBlue,
    borderRadius: vw(10),
    marginBottom: vh(18),
    height: vh(65),
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  dropdownPlaceholder: {
    color: "#737373",
  },
  dropdownModal: {
    backgroundColor: "#fff",
    borderRadius: 10,
    width: '80%',
    alignSelf: 'center',
    maxHeight: '70%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    padding: 16,
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  dropdownTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#000",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  languageOption: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#A3A3A3",
  },
  languageText: {
    fontSize: 16,
    color: "#000",
  },
  selectedLanguageText: {
    fontWeight: 'bold',
    color: Color.blue,
  },
});
