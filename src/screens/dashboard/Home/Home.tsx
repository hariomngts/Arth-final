import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { BASE_URL } from "apiServices/apiServices";
import { ICONS, IMAGES } from "assets";
import axios from "axios";
import { Column, H5, H8, H9, Row, ScrollView, Spacer, Svg } from "primitives";
import H10 from "primitives/Typography/H10";
import React, { useCallback, useEffect, useState } from "react";
import {
  Animated,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedDispatch, useTypedSelector } from "store";
import {
  getAllUserPlansAction,
  getUserNotificaionsAction,
} from "store/slices/user/action";
import Color from "themes/colors";
import { normalize, vh, vw } from "themes/metrics";
const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigation: any = useNavigation();
  const dispatch = useTypedDispatch();
  const [plans, setPlans] = useState([]);
  const { userId, myPlans } = useTypedSelector((state) => state.userReducer);
  const { token } = useTypedSelector((store) => store.authReducer);

  
  const onPressPlans = (plan: string) => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.PlanInformation,
      params: {
        plan,
      },
    });
  };
  const getAllPlansAction = async () => {
    try {
      console.log("inside getAllPlansAction")
      const response = await axios.get(`${BASE_URL}insureus/plan/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = response.data || [];
      console.log("plans data with Hariom", response);
      
      setPlans(data);
    } catch (error) {
      console.log("inside getAllPlansAction catch")
      console.error("Error fetching all plans:", error);
    }
  };

  const navigateToNotification = () => {
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.Notifications,
    });
  };

  useFocusEffect(
    useCallback(() => {
      dispatch(getAllUserPlansAction({ params: { userId } }));
    }, [dispatch, userId])
  );
  useEffect(() => {
    dispatch(
      getUserNotificaionsAction({
        params: {
          userId: userId,
        },
        success: () => {},
        failure: () => {},
      })
    );
   // getAllPlansAction();
  }, [userId, dispatch]);

  const renderCard = (item: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => onPressPlans(item)}
        style={styles.cardWrapper}
      >
        <LinearGradient
          style={styles.plansCard}
          start={{ x: 0, y: 0 }}
          colors={
            item.name === "Gold"
              ? ["#FDC131", "#97731D"]
              : item.name === "Sliver"
              ? ["#C0C0C0", "#A9A9A9", "#808080"]
              : ["#F4923B", "#763B05"]
          }
        >
          <Column height={"100%"} width={"100%"} backgroundColor={"#F1F1F1"}>
            <LinearGradient
              start={{ x: 0, y: 0 }}
              colors={
                item.name === "Gold"
                  ? ["#FDD540", "#FDA81D", "#FB8D09"]
                  : item.name === "Sliver"
                  ? ["#C0C0C0", "#A9A9A9", "#808080"]
                  : ["#FFA453", "#E88022", "#D96903"]
              }
              style={styles.titleCard}
            >
              <H8 bold color="#fff" marginLeft={vw(25)}>
                {`${item.name} Tier Insurance`}
              </H8>
            </LinearGradient>
            <Column paddingHorizontal={vw(24)} gap={vh(9)} marginTop={vh(9)}>
              <Row justifyContent="space-between">
                <H9 color="#5B5B5B" semibold>
                  Premium Rate: 23%
                </H9>
                <View style={styles.barView}>
                  <Animated.View style={[styles.colorBar, { width: "23%" }]} />
                </View>
              </Row>
              <Row justifyContent="space-between">
                <H9 color="#5B5B5B" semibold>
                  Monthly Payout: ₹ {item.monthlyPremiumAmount}
                </H9>
                <View style={styles.barView}>
                  <Animated.View style={[styles.colorBar, { width: "23%" }]} />
                </View>
              </Row>
            </Column>
            <Row paddingHorizontal={vw(20)} gap={vw(12)}>
              {[
                "Priority Claims",
                "Instant Assistance",
                "Technical Assistance",
              ].map((text, idx) => (
                <Row
                  key={idx}
                  gap={vw(4)}
                  alignItems="center"
                  marginTop={vh(10)}
                >
                  <Svg Component={ICONS.check_circle} style={styles.arrow} />
                  <H10 fontSize={vw(9)} semibold color="#5B5B5B">
                    {text}
                  </H10>
                </Row>
              ))}
            </Row>
          </Column>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
          <Svg Component={ICONS.arthlogo} style={styles.aarthLogo} />
        </TouchableOpacity>
        <View style={styles.searchbar}>
          <ICONS.search />
          <TextInput
            placeholderTextColor={Color.textBlue}
            placeholder="Search for Assistance Program"
            value={searchQuery}
            style={styles.searchInput}
            onChangeText={(val: string) => setSearchQuery(val)}
          />
        </View>
        <TouchableOpacity activeOpacity={0.7} onPress={navigateToNotification}>
          <ICONS.bell />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: vw(50) }}>
        <View
          style={{
            height: vh(250),
            marginHorizontal: vw(25),
            marginTop: vh(20),
          }}
        >
          <Swiper
            // autoplay
            autoplayTimeout={2}
            loop={true}
            index={0}
            paginationStyle={{ bottom: 0 }}
            // showsPagination
          >
            <Pressable
              style={{ width: vw(378), height: vh(200) }}
              onPress={() => {}}
            >
              <Image
                source={IMAGES.swiperDummy}
                style={{ width: vw(378), height: vw(200), resizeMode: "cover" }}
              />
            </Pressable>
            <Pressable
              style={{ width: vw(378), height: vh(200) }}
              onPress={() => {}}
            >
              <Image
                source={IMAGES.swiperDummy}
                style={{ width: vw(378), height: vh(200), resizeMode: "cover" }}
              />
            </Pressable>
            <Pressable
              style={{ width: vw(378), height: vh(200) }}
              onPress={() => {}}
            >
              <Image
                source={IMAGES.swiperDummy}
                style={{ width: vw(378), height: vh(200), resizeMode: "cover" }}
              />
            </Pressable>
          </Swiper>
        </View>
        {/* <Spacer large /> */}
        <H5 marginHorizontal={vw(25)}>Plans for you</H5>
        <Spacer large />
        <View style={styles.plans}>
          {myPlans?.map((item: any) => renderCard(item))}
        </View> 
        {/* <View style={styles.plans}>
          {Array.isArray(plans) && plans.length > 0 ? (
            plans?.map((item: any) => renderCard(item))
          ) : (
            <H9 color="#999" textAlign="center">
              No plans available
            </H9>
          )}
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  aarthLogo: {
    height: normalize(25),
    width: normalize(36),
    alignSelf: "center",
  },
  plans: {
    alignItems: "center",
    gap: vh(12),
  },
  searchbar: {
    gap: vw(14),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: vw(14),
    height: normalize(38),
    width: vw(280),
    borderRadius: normalize(10),
    borderColor: Color.textBlue,
    borderWidth: 1,
    backgroundColor: Color.white,
    // marginHorizontal: normalize(25),
  },
  searchInput: {
    color: Color.textBlue,
    fontSize: normalize(14),
    fontWeight: "400",
    backgroundColor: Color.white,
    paddingBottom: Platform.OS === "android" ? vw(8) : vw(0),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: vw(9),
    marginTop: vh(20),
    height: vh(50),
    width: vw(378),
    backgroundColor: Color.athensGray,
    // justifyContent: 'space-between',
    // paddingHorizontal: normalize(25),
    // paddingVertical: normalize(30),
    borderRadius: normalize(5),
    alignSelf: "center",
  },
  headerIcon: {
    width: normalize(25),
    height: normalize(25),
  },
  policy: {
    height: vh(150),
    width: vw(378),
  },

  plansCard: {
    height: vh(175),
    width: vw(378),
    padding: vw(3),
  },
  titleCard: {
    width: "100%",
    height: vw(37),
    marginTop: vh(19),
    justifyContent: "center",
  },
  barView: {
    height: vw(7),
    width: vw(140),
    borderRadius: vw(14),
    borderWidth: 1,
    borderColor: "#5B5B5B",
  },
  colorBar: {
    backgroundColor: "#5B5B5B",
    height: "100%",
    borderRadius: vw(14),
  },
  arrow: {
    height: vw(17),
    width: vw(17),
  },
  cardWrapper: {
    // borderRadius: vw(10),
    overflow: "hidden",
  },
});
