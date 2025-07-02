import { BaseButton } from "components/Button";
import CustomTextInput from "components/CustomTextInput";
import { TextInputField } from "components/Inputs";
import { Column, H6 } from "primitives";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Color from "themes/colors";
import { vw } from "themes/metrics";

const AddSkills = ({ addSkills }: any) => {
  const [skill, setSkill] = useState<any>({
    title: "",
    experinece: "",
    skillsSets: "",
  });
  const onPresSave = () => {
    let payload = {
      title: skill.title,
      experinece: skill.experinece,
      skillsSets: skill.skillsSets.split(",").map((item: any) => item.trim()),
    };
    addSkills(payload);
  };
  const handleOnChange = (text: string, type: string) => {
    setSkill((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  return (
    <View>
      <H6 medium alignSelf="center">
        Add a Skill
      </H6>
      <Column gap={vw(15)} marginTop={vw(20)}>
        <TextInputField
          value={skill.title}
          placeholderTextColor={Color.grey8}
          label="Add Title of skill"
          placeholder="Enter the Title of skill"
          onChangeText={(res) => handleOnChange(res, "title")}
          textContainerStyle={{
            paddingTop: vw(8),
            backgroundColor: Color.white,
            height: "auto",
            borderWidth: 1,
            justifyContent: "space-between",
          }}
        />
        <TextInputField
          value={skill.experinece}
          placeholderTextColor={Color.grey8}
          label="Experience using skill"
          placeholder="How long have you used the skill for (In years)"
          onChangeText={(res) => handleOnChange(res, "experinece")}
          keyboardType="numeric"
          textContainerStyle={{
            paddingTop: vw(8),
            backgroundColor: Color.white,
            height: vw(80),
            borderWidth: 1,
            justifyContent: "space-between",
          }}
        />
        <TextInputField
          value={skill.skillsSets}
          placeholderTextColor={Color.grey8}
          label="Add skill tags"
          placeholder="Add skill tags eg: css,html,java"
          onChangeText={(res) => handleOnChange(res, "skillsSets")}
          style={{ marginTop: vw(20), color: Color.greyText }}
          multiline
          textContainerStyle={{
            marginBottom: vw(16),
            backgroundColor: Color.white,
            height: vw(120),
            borderWidth: 1,
            justifyContent: "space-between",
          }}
        />
      </Column>
      <Column marginTop={vw(40)}>
        <BaseButton title="Save" onPress={onPresSave} />
      </Column>
    </View>
  );
};

export default AddSkills;

const styles = StyleSheet.create({});
