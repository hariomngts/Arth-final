import { useNavigation, useRoute } from "@react-navigation/native";
import { BASE_URL } from "apiServices/apiServices";
import { ICONS } from "assets";
import axios from "axios";
import { BaseButton } from "components/Button";
import { GeneralHeader } from "components/Header";
import { BaseInput } from "components/Inputs";
import Loader from "components/Loader";
import { showErrorToast, showSuccessToast } from "components/Toast";
import { Column, H3, H7, Row, Spacer, Svg, Touchable } from "primitives";
import React, { useCallback, useState } from "react";
import { SafeAreaView } from "react-native";
import DocumentPicker, { types } from "react-native-document-picker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedDispatch, useTypedSelector } from "store";
import {
  createOrderAction,
  updatePaymentStatusAction,
} from "store/slices/user/action";
import Color from "themes/colors";
import { isIOS, normalize } from "themes/metrics";
import { initiatePayment } from "utils/paymentMethod";

const DocumentUpload = () => {
  const navigation: any = useNavigation();
  const { plan } = useRoute<any>()?.params;
  const dispatch = useTypedDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [state, updateState] = useState({
    doc1: { name: "", uri: "", id: "" },
    doc2: { name: "", uri: "", id: "" },
    doc3: { name: "", uri: "", id: "" },
  });
  const { token } = useTypedSelector((store) => store.authReducer);
  const { userId, name, myPlans } = useTypedSelector(
    (state) => state.userReducer
  );
  const handleOnChange = (text: string, type: string) => {};

  const uploadFile = useCallback(
    async (file: any, id: number) => {
      console.log("uploadFile", file);
      try {
        const formData = new FormData();
        formData.append("file", {
          uri: file?.[0].uri,
          name: file?.[0]?.name,
          type: "application/pdf",
        });
        console.log("formData", formData);
        const response = await axios.post(
          `${BASE_URL}insureus/public/s3/upload/file`,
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
          showSuccessToast({ label: "Success", description: "File uploaded" });
          updateState((prev) => ({
            ...prev,
            [`doc${id}`]: {
              name: file?.[0]?.name,
              uri: file?.[0]?.uri,
              id: response?.data,
            },
          }));
        }
        console.log("File uploaded successfully:", response.data, response);
      } catch (error: any) {
        showErrorToast({ label: "Error", description: error.message });
        console.error("Error uploading file:", error);
      }
    },
    [token, updateState]
  );

  /**
   * Open Document picker - (Images & PDF)
   */
  const openPdfPicker = useCallback(
    async (id: number) => {
      try {
        const file = await DocumentPicker.pick({
          presentationStyle: "fullScreen",
          type: [types.pdf],
          allowMultiSelection: false,
        });
        console.log("file ", file);
        uploadFile(file, id);
      } catch (error) {
        console.log("Error ~ openPdfPicker", error);
      }
    },
    [uploadFile]
  );

  const onPressContinue = async () => {
    let payload = {
      documents: [
        {
          documentId: state.doc1.id,
        },
        {
          documentId: state.doc2.id,
        },
        {
          documentId: state.doc3.id,
        },
      ],
    };
    if (!state.doc1.id || !state.doc2.id || !state.doc3.id) {
      showErrorToast({
        label: "Error",
        description: "Please upload all documents",
      });
      return;
    }
    setIsLoading(true);

    let currentPlan =
      plan === "Gold"
        ? myPlans?.[0]
        : plan === "Silver"
        ? myPlans?.[1]
        : myPlans?.[2];

    dispatch(
      createOrderAction({
        params: {
          // amount: currentPlan?.monthlyPremiumAmount,
          amount: 1800,
          user: { userId },
          period: "monthly",
          totalCount: currentPlan?.validityPeriod,
          plan: currentPlan,
        },
      })
    )
      .unwrap()
      .then((response: any) => {
        setIsLoading(false);
        console.log("resorder", response);
        initiatePayment({
          subscription_id: response,
          amount: currentPlan?.monthlyPremiumAmount,
          profile: {
            // name,
            // email,
            // contact: phoneNumber || '1234567890',
          },
          success: (res: any) => {
            console.log("res===>>>", res);
            setTimeout(() => {
              setIsLoading(true);
              dispatch(
                updatePaymentStatusAction({
                  params: {
                    user: { userId },
                    planName: currentPlan?.name,
                    subscriptionId: res.razorpay_subscription_id,
                    //  4718 6091 0820 4366
                    customerName: name,
                    fullClaimAmount: currentPlan?.totalAmount,
                    ...payload,
                  },
                })
              )
                .unwrap()
                .then((response: any) => {
                  console.log("res===>>>", response);
                  setIsLoading(false);
                  navigation.navigate(SCREEN_NAMES.CommonStack, {
                    screen: SCREEN_NAMES.PaymentSuccess,
                  });
                })
                .catch((error: any) => {
                  setIsLoading(false);
                  console.log(error);
                });
            }, 1000);
          },
          failure: () => {
            setIsLoading(false);
          },
        });
      })
      .catch((error: any) => {
        setIsLoading(false);
        console.log(error);
      });
  };

  return (
    <SafeAreaView style={{ backgroundColor: "white", flex: 1 }}>
      <GeneralHeader label="Plan Information" />
      <KeyboardAwareScrollView
        contentContainerStyle={{ paddingHorizontal: normalize(20) }}
      >
        <Spacer large />
        <H3>Supporting Documents</H3>
        <Spacer />
        <H7 light>Please upload the supporting documents</H7>
        <Spacer />
        <Row>
          <Touchable
            {...{ marginTop: normalize(16), width: "78%", zIndex: 1 }}
            onPress={() => {
              // openPdfFile();
            }}
          >
            <BaseInput
              isPng
              editable={false}
              leftIcon={state.doc1.name ? ICONS.pdf : ""}
              onChangeText={(res) => handleOnChange(res, "name")}
              value={state.doc1.name || ""}
              placeholder={"Please submit last payslip*"}
              style={{ fontSize: 12 }}
              textContainerStyle={{
                borderColor: Color.primaryBlue,
              }}
              numberOfLines={1}
            />
          </Touchable>
          <Touchable
            onPress={() => openPdfPicker(1)}
            {...{
              width: 52,
              height: 52,
              marginLeft: 20,
              borderRadius: 10,
              marginTop: 10,
              alignSelf: "center",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#5166E9",
            }}
          >
            <Svg style={{ height: 16, width: 16 }} Component={ICONS.upload} />
          </Touchable>
        </Row>

        <Row>
          <BaseInput
            editable={false}
            isPng
            // onChangeText={res => handleOnChange(res, 'name')}
            leftIcon={state.doc2.name ? ICONS.pdf : ""}
            value={state.doc2.name || ""}
            placeholder={"Please submit last payslip*"}
            style={{ fontSize: 12 }}
            textContainerStyle={{
              marginTop: normalize(16),
              width: "78%",
              borderColor:
                // error.nameError
                //   ? Color.warningRed
                //   :
                Color.primaryBlue,
            }}
          />
          <Touchable
            onPress={() => openPdfPicker(2)}
            {...{
              width: 52,
              height: 52,
              marginLeft: 20,
              marginTop: 10,
              borderRadius: 10,
              alignSelf: "center",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#5166E9",
            }}
          >
            <Svg style={{ height: 16, width: 16 }} Component={ICONS.upload} />
          </Touchable>
        </Row>

        <Row>
          <BaseInput
            editable={false}
            isPng
            onChangeText={(res) => handleOnChange(res, "name")}
            leftIcon={state.doc3.name ? ICONS.pdf : ""}
            value={state.doc3.name || ""}
            placeholder={"Please submit payslip* of last organistion"}
            style={{ fontSize: 12 }}
            textContainerStyle={{
              marginTop: normalize(16),
              width: "78%",
              borderColor:
                // error.nameError
                //   ? Color.warningRed
                //   :
                Color.primaryBlue,
            }}
          />
          <Touchable
            onPress={() => openPdfPicker(3)}
            {...{
              width: 52,
              height: 52,
              marginLeft: 20,
              borderRadius: 10,
              alignSelf: "center",
              marginTop: 10,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#5166E9",
            }}
          >
            <Svg style={{ height: 16, width: 16 }} Component={ICONS.upload} />
          </Touchable>
        </Row>
      </KeyboardAwareScrollView>
      <Column paddingHorizontal={normalize(24)} paddingVertical={normalize(16)}>
        <BaseButton
          bold
          title="Continue to Payment"
          paddingHorizontal={24}
          onPress={onPressContinue}
        />
        {!isIOS && <Spacer />}
      </Column>
      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};

export default DocumentUpload;
