import { useNavigation } from "@react-navigation/native";
import { ICONS, IMAGES } from "assets";
import { GeneralHeader } from "components/Header";
import { Column, H5, H7, H9, Row, Spacer, Svg } from "primitives";
import React, { useRef, useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedSelector } from "store";
import Color from "themes/colors";
import { vw } from "themes/metrics";

import Setting from "./Setting";

const AccountTab = () => {
  const { name, usernameId, bio, githubUrl, documents } = useTypedSelector(
    (state) => state.userReducer
  );
  const bottomSheetRef = useRef<any>(null);
  const navigation = useNavigation<any>();
  const [errorImage, setErrorImage] = useState(false);

  const navigateToEditProfile = () => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.EditProfile,
    });
  };

  return (
    <SafeAreaView
      style={{
        backgroundColor: Color.white,
        paddingHorizontal: vw(22),
        flex: 1,
      }}
    >
      <GeneralHeader
        label="Profile"
        hideBackButton
        rightIconStyle={{ height: vw(22), width: vw(22), marginLeft: vw(25) }}
      />
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <Column
          backgroundColor={Color.bluishGrey}
          padding={vw(12)}
          borderRadius={vw(5)}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 40, right: 40 }}
            style={{
              position: "absolute",
              top: vw(8),
              right: vw(8),
              // padding: 12,
              // backgroundColor: 'red'
            }}
            onPress={navigateToEditProfile}
          >
            <Svg
              Component={ICONS.editIcon}
              style={{
                height: vw(18),
                width: vw(18),
              }}
            />
          </TouchableOpacity>
          <Row gap={vw(15)}>
            <View>
              <Image
                source={
                  documents.length > 0
                    ? errorImage
                      ? IMAGES.dummyUser
                      : { uri: documents[0]?.documentS3Url }
                    : IMAGES.dummyUser
                }
                style={{
                  height: vw(70),
                  width: vw(70),
                  backgroundColor: Color.athensGray,
                  borderRadius: vw(35),
                }}
                onError={() => setErrorImage(true)}
              />
            </View>
            <Column gap={vw(5)} marginTop={vw(5)}>
              <H5
                color={Color.textBlue}
                bold
                numberOfLines={1}
                maxWidth={vw(250)}
              >
                {name}
              </H5>
              <H7
                color={Color.textBlue}
                medium
                numberOfLines={1}
                maxWidth={vw(250)}
              >
                {usernameId}
              </H7>
              <H7
                color={Color.textBlue}
                medium
                numberOfLines={1}
                maxWidth={vw(250)}
              >
                {githubUrl}
              </H7>
            </Column>
          </Row>
          <Spacer />
          <Column>
            <Spacer smallest />
            <H9 medium color={Color.textGray} numberOfLines={2}>
              {bio}
            </H9>
          </Column>
        </Column>
        <Spacer largest />
        <Setting ref={bottomSheetRef} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default AccountTab;

const styles = StyleSheet.create({});
