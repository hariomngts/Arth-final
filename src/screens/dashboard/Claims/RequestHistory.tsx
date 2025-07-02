import { useNavigation } from "@react-navigation/native";
import { ICONS } from "assets";
import { BaseButton } from "components/Button";
import CustomCard from "components/Cards/CustomCard/CustomCard";
import Card from "components/Cards/RequestClaimCard";
import CustomBottomSheet from "components/CustomBottomSheet/CustomBottomSheet";
import { GeneralHeader } from "components/Header";
import {
  Column,
  H5,
  H6,
  H7,
  H8,
  H9,
  Row,
  ScrollView,
  Spacer,
  Svg,
  Touchable,
} from "primitives";
import React, { memo, useEffect, useRef, useState } from "react";
import { Linking } from "react-native";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch } from "react-redux";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedSelector } from "store";
import type { AppDispatch } from "store"; // Make sure AppDispatch is exported from your store
import { ClaimDataModal } from "store/slices/claims/@types";
import { getClaimRequestAction } from "store/slices/claims/action";
import Color from "themes/colors";
import { vw } from "themes/metrics";
import { CLAIMS_STATUS } from "utils/enum";

const RequestHistory = () => {
  const navigation = useNavigation();
  const pdfs = [
    {
      name: "Relief Document",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
      name: "Aadhar Proof",
      url: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf",
    },
  ];

  // Sample data for claimListData
  //   const claimListData = [
  //   {
  //     claimId: '1',
  //     createDate: '21/05/2024',
  //     name: 'Anish Kulkarni',
  //     claimStatus: 'UNDER_REVIEW',
  //   },
  //   {
  //     claimId: '2',
  //     createDate: '19/05/2024',
  //     name: 'Priya Sharma',
  //     claimStatus: 'APPROVED',
  //   },
  //   {
  //     claimId: '3',
  //     createDate: '17/05/2024',
  //     name: 'Raj Verma',
  //     claimStatus: 'REJECTED',
  //   },
  //   {
  //     claimId: '4',
  //     createDate: '15/05/2024',
  //     name: 'Nikhil Tiwari',
  //     claimStatus: 'SUBMITTED',
  //   },
  // ];

  const claimListData = [
    {
      claimId: "1",
      createDate: "21/05/2024",
      name: "Anish Kulkarni",
      claimStatus: "UNDER_REVIEW",
      pdfs: [
        {
          name: "Relief Document",
          url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
        },
        {
          name: "Aadhar Proof",
          url: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf",
        },
      ],
    },
    // add more items as needed...
  ];

  const { userId } = useTypedSelector((state) => state.userReducer);
  const bottomSheetRef = useRef<any>(null);
  const dispatch: AppDispatch = useDispatch();
  const [claimList, setClaimList] = useState<any[]>([]);
  useEffect(() => {
    dispatch(
      getClaimRequestAction({
        params: { userId: userId },
        success: (res: any) => {
          console.log("res==>>", res);
          setClaimList(res);
        },
        failure: (err: any) => {
          console.error("Error fetching claim requests:", err);
        },
      })
    );
  }, [dispatch, userId]);

  // const claim: ClaimDataModal = [
  //   {
  //     claimId: 1,
  //     claimStatus: CLAIMS_STATUS.UNDER_REVIEW,
  //     name: 'Submit claim request',
  //     createDate: '21/05/2024',
  //   },
  //   {
  //     claimId: 2,
  //     claimStatus: CLAIMS_STATUS.REJECTED,
  //     name: 'Know how to file claim',
  //     createDate: ' 21/05/2024',
  //   },
  //   {
  //     claimId: 3,
  //     claimStatus: CLAIMS_STATUS.APPROVED,
  //     name: 'Contact an insurer',
  //     createDate: '21/05/2024',
  //   },
  // ];

  const onPressViewReason = () => {
    bottomSheetRef?.current?.show();
  };

  let sampleText = `Dorem ipsum dolor sit amet, consectetur adipiscing elit. Nuncvulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos`;

  const renderCurrentRequest = () => {
    const [showFullText, setShowFullText] = React.useState(false);
    const toggleShowFullText = () => {
      setShowFullText((prev) => !prev);
    };
    return (
      <View style={styles.fullCardStyle}>
        <Touchable {...styles.messageIconContainer}>
          <Svg Component={ICONS.messageClaim} style={styles.messageIcon} />
        </Touchable>
        <H5 semibold>Reason of the Relief Request</H5>
        <Row>
          <Svg Component={ICONS.calendar} style={styles.calendarIcon} />
          <Text style={[styles.subTitleText]}>{"21/05/2024"}</Text>
        </Row>
        <Row>
          <H8 semibold>Relief Request by:</H8>
          <Spacer smallest />
          <H8>Anish Kulkarni</H8>
        </Row>
        <Row>
          <H8 semibold>Phone Number:</H8>
          <Spacer smallest />
          <H8>+91-7474302974</H8>
        </Row>
        <Column>
          <H8 semibold>Description:</H8>
          <Spacer smallest />
          <H8>
            {showFullText ? sampleText : sampleText.slice(0, 150) + "..."}
            {"  "}
            <H8 color={Color.textBlue} underline onPress={toggleShowFullText}>
              {showFullText ? "Show Less" : "View All"}
            </H8>
          </H8>
        </Column>
        <H5 semibold>List of Documents submitted:</H5>
        <Row justifyContent="space-between">
          <Row gap={vw(8)}>
            <Svg Component={ICONS.pdfIcon} style={styles.pdfIcon} />
            <H7>PDF 1</H7>
          </Row>
          <Row gap={vw(8)}>
             <Touchable
              onPress={() => {
                Linking.openURL('https://www.aeee.in/wp-content/uploads/2020/08/Sample-pdf.pdf').catch((err) =>
                  Toast.show({
                    type: "error",
                    text1: "Failed to open PDF",
                    text2: "Please try again later.",
                  })
                );
              }}
            >
              <Svg Component={ICONS.greyEye} style={styles.pdfIcon} />
            </Touchable>
            <Touchable>
              <Svg Component={ICONS.trash} style={styles.pdfIcon} />
            </Touchable>
          </Row>
        </Row>
        <Row justifyContent="space-between" marginTop={vw(4)}>
          <Row gap={vw(8)}>
            <Svg Component={ICONS.pdfIcon} style={styles.pdfIcon} />
            <H7>PDF 1</H7>
          </Row>
          <Row gap={vw(8)}>
            <Touchable
              onPress={() => {
                Linking.openURL('https://morth.nic.in/sites/default/files/dd12-13_0.pdf').catch((err) =>
                  Toast.show({
                    type: "error",
                    text1: "Failed to open PDF",
                    text2: "Please try again later.",
                  })
                );
              }}
            >
              <Svg Component={ICONS.greyEye} style={styles.pdfIcon} />
            </Touchable>
            <Touchable onPress={() => {}}>
              <Svg Component={ICONS.trash} style={styles.pdfIcon} />
            </Touchable>
          </Row>
        </Row>
        <Column>
          <Touchable
            onPress={() => {
              onPressViewReason();
            }}
            marginTop={vw(10)}
            backgroundColor={Color.textBlue}
            borderRadius={vw(6)}
            alignItems="center"
            justifyContent="center"
            height={vw(35)}
          >
            <H7 color={Color.white} bold>
              Cancel
            </H7>
          </Touchable>
          <Row
            alignItems="center"
            alignSelf="center"
            marginTop={vw(15)}
            gap={vw(10)}
          >
            <Svg Component={ICONS.iInfo} style={styles.infoIcon} />
            <H8 color={Color.textBlue}>Cancellation upto 24 hrs</H8>
          </Row>
        </Column>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="" />
      <Spacer />
      <Text style={styles.headerText}>Request History</Text>
      <Spacer large />
      <ScrollView contentContainerStyle={styles.innerContainer}>
        <H6 semibold>Current Request</H6>
        <Spacer />
        {renderCurrentRequest()}
        <Spacer />
        <H6 semibold>Past Requests</H6>
        <FlatList
          data={claimListData}
          renderItem={({ item }) => <Card {...item} />}
          keyExtractor={(item, index) => index.toString()}
        />
        <CustomBottomSheet ref={bottomSheetRef} height={vw(400)}>
          <>
            <H6
              alignSelf="center"
              fontSize={vw(25)}
              semibold
              color={Color.textBlue}
            >
              Reason of Rejection
            </H6>
            <Column gap={vw(20)}>
              <Spacer />
              <Column>
                <H8 marginBottom={vw(10)}>Date of Relief Request</H8>
                <Row>
                  <Svg Component={ICONS.calendar} style={styles.calendarIcon} />
                  <Text style={[styles.subTitleText]}>{"21/05/2024"}</Text>
                </Row>
              </Column>
              <Row>
                <H8 semibold>Relief Request by:</H8>
                <Spacer smallest />
                <H8>Anish Kulkarni</H8>
              </Row>
              <Row>
                <H8 semibold>Phone Number:</H8>
                <Spacer smallest />
                <H8>+91-7474302974</H8>
              </Row>
              <Column>
                <H8 semibold>Description:</H8>
                <Spacer smallest />
                <H8>{sampleText}</H8>
              </Column>
            </Column>
          </>
        </CustomBottomSheet>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RequestHistory;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  innerContainer: {
    paddingHorizontal: vw(23),
  },
  headerText: {
    fontSize: vw(28),
    fontWeight: "600",
    marginLeft: vw(23),
    color: Color.black,
  },
  titleText: {
    fontSize: vw(16),
    fontWeight: "700",
    color: Color.black,
  },
  subTitleText: {
    fontSize: vw(14),
    fontWeight: "400",
    color: "#5F5F5F",
  },
  arrowStyle: {
    height: vw(24),
    width: vw(24),
    position: "absolute",
    right: vw(18),
  },
  fullCardStyle: {
    paddingHorizontal: vw(13),
    paddingVertical: vw(20),
    borderRadius: vw(12),
    gap: vw(10),
    backgroundColor: Color.grey4,
  },
  cardStyle: {
    flexDirection: "row",
    gap: vw(14),
    alignItems: "center",
    marginVertical: vw(20),
    backgroundColor: Color.grey4,
    padding: vw(12),
    width: "100%",
    borderRadius: vw(10),
  },
  cardIcon: {
    height: vw(45),
    width: vw(45),
  },
  calendarIcon: {
    height: vw(15),
    width: vw(15),
    marginRight: vw(5),
  },
  pdfIcon: {
    height: vw(26),
    width: vw(26),
  },
  messageIconContainer: {
    position: "absolute",
    top: vw(20),
    right: vw(20),
  },
  messageIcon: {
    // position: 'absolute',
    // top: vw(20),
    // right: vw(20),
    height: vw(40),
    width: vw(40),
  },
  infoIcon: {
    width: vw(15),
    height: vw(15),
  },
});
