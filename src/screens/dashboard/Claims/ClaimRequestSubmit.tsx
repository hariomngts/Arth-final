import { GeneralHeader } from "components/Header";
import React from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import Color from "themes/colors";

type Props = {};

const ClaimRequestSubmit = (props: Props) => {
  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader />
      <View style={styles.mainContainer}>
        <Image
          source={require("assets/images/SubmitSuccess.png")}
          style={{ width: 240, height: 240 }}
        />
        <View style={styles.textContainer}>
          <Text style={styles.title}>Congratulations</Text>
          <Text style={styles.subtitle}>Your claim has been submitted</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  mainContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 60,
    paddingTop: "25%",
  },
  title: {
    fontSize: 35,
    fontWeight: "700",
    color: "#1C5148",
  },
  textContainer: {
    alignItems: "center",
    gap: 20,
  },
  subtitle: {
    fontSize: 20,
    color: Color.blue,
    lineHeight: 35,
    fontWeight: "600",
    textAlign: "center",
    paddingHorizontal: 60,
    letterSpacing: 0.15,
  },
});

export default ClaimRequestSubmit;
