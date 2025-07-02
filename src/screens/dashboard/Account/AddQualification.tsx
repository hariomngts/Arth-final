import DateTimePicker from "@react-native-community/datetimepicker";
import { BaseButton } from "components/Button";
import { TextInputField } from "components/Inputs";
import { Column, H6, H8 } from "primitives";
import React, { useState } from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";
import Color from "themes/colors";
import { vw } from "themes/metrics";

const formatDate = (date: Date) => {
  return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1)
    .toString()
    .padStart(2, "0")}/${date.getFullYear()}`;
};

const AddQualification = ({ addQualification }: any) => {
  const [details, setDetails] = useState<any>({
    schoolName: "",
    degreeName: "",
    grade: "",
    startDate: "",
    endDate: "",
  });

  const [pickerState, setPickerState] = useState({
    show: false,
    mode: "date",
    field: "",
  });

  const [error, setError] = useState("");

  const onChangeDate = (event: any, selectedDate: Date | undefined) => {
    if (Platform.OS === "android") {
      setPickerState({ ...pickerState, show: false });
    }
    if (selectedDate) {
      const dateStr = formatDate(selectedDate);
      setDetails((prev) => ({
        ...prev,
        [pickerState.field]: dateStr,
      }));

      if (
        pickerState.field === "endDate" &&
        details.startDate &&
        new Date(selectedDate) <
          new Date(details.startDate.split("/").reverse().join("/"))
      ) {
        setError("End date must be after start date");
      } else {
        setError("");
      }
    }
  };

  const openDatePicker = (field: "startDate" | "endDate") => {
    setPickerState({ show: true, mode: "date", field });
  };

  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  const onPresSave = () => {
    if (!error) {
      addQualification(details);
    }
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
          onChangeText={(res) => handleOnChange(res, "schoolName")}
          textContainerStyle={styles.inputBox}
        />
        <TextInputField
          value={details.degreeName}
          placeholderTextColor={Color.grey8}
          label="Add name of Qualification"
          placeholder="Enter the title of degree, certification or diploma"
          onChangeText={(res) => handleOnChange(res, "degreeName")}
          textContainerStyle={{
            paddingTop: vw(8),
            backgroundColor: Color.white,
            height: vw(80),
            borderWidth: 1,
            justifyContent: "space-between",
          }}
        />
        <TextInputField
          value={details.grade}
          placeholderTextColor={Color.grey8}
          label="Grade"
          placeholder="Enter the grade achieved"
          onChangeText={(res) => handleOnChange(res, "grade")}
          textContainerStyle={{
            paddingTop: vw(8),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: "space-between",
          }}
        />
        <TouchableOpacity onPress={() => openDatePicker("startDate")}>
          <TextInputField
            value={details.startDate}
            label="Start Date"
            placeholder="Select start date"
            placeholderTextColor={Color.grey8}
            editable={false}
            textContainerStyle={styles.inputBox}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => openDatePicker("endDate")}>
          <TextInputField
            value={details.endDate}
            label="End Date"
            placeholder="Select end date"
            placeholderTextColor={Color.grey8}
            editable={false}
            onPressIn={() => openDatePicker("endDate")}
            textContainerStyle={styles.inputBox}
          />
        </TouchableOpacity>
        {error ? <H8 color="red">{error}</H8> : null}
      </Column>
      <Column marginTop={vw(40)}>
        <BaseButton title="Save" onPress={onPresSave} />
      </Column>

      {pickerState.show && (
        <DateTimePicker
          mode="date"
          display="calendar"
          value={new Date()}
          onChange={onChangeDate}
        />
      )}
    </View>
  );
};

export default AddQualification;

const styles = StyleSheet.create({
  inputBox: {
    paddingTop: vw(8),
    backgroundColor: Color.white,
    height: vw(60),
    borderWidth: 1,
    justifyContent: "space-between",
  },
});
