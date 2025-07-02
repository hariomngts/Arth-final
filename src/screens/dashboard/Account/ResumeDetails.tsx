import { useNavigation } from "@react-navigation/native";
import { ICONS } from "assets";
import { BaseButton } from "components/Button";
import CustomBottomSheet from "components/CustomBottomSheet/CustomBottomSheet";
import { GeneralHeader } from "components/Header";
import { TextInputField } from "components/Inputs";
import { Column, H6, H7, H8, H9, Row, ScrollView, Spacer } from "primitives";
import React, { useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { SCREEN_NAMES } from "router/ScreenNames";
import { useTypedSelector } from "store";
import {
  addResumeDetailsAction,
  deleteCategoryAction,
  deleteProjectAction,
  deleteQualificationAction,
  deleteSkillAction,
  getMediaFileAction,
  getUserResumeAction,
  updateResumeDetailsAction,
} from "store/slices/user/action";
import Color from "themes/colors";
import { vh, vw } from "themes/metrics";

import AddQualification from "./AddQualification";
import AddSkills from "./AddSkills";

type Props = {};

const ResumeDetails = (props: Props) => {
  const navigation = useNavigation<any>();
  const { name, userId, resumeDetails, documents } = useTypedSelector(
    (state) => state.userReducer
  );
  const [resumeId, setResumeId] = useState<any>("");
  const bottomSheetRef = useRef<any>(null);
  const bottomSheetRef1 = useRef<any>(null);
  const bottomSheetRef2 = useRef<any>(null);
  const inputRefs = useRef<any>([]);
  const dispatch: any = useDispatch();

  const [skills, setSkills] = useState<any>([]);
  const [qualifications, setQualifications] = useState<any>([]);
  const [projects, setProjects] = useState<any>([]);
  const [details, setDetails] = useState<any>({
    about: "",
    name: "",
    qualification: "",
    email: "",
    contact: "",
    projects: "",
    git: "",
    linkedIn: "",
    twitter: "",
    instagram: "",
  });
  const [error, setError] = useState({
    aboutError: "",
    nameError: "",
    qualificationError: "",
    skillsError: "",
    emailError: "",
    gitError: "",
    genderError: "",
  });

  useEffect(() => {
    setDetails({
      name,
    });
    let formData = new FormData();
    formData.append("id", documents[0]?.documentId.toString());
    getMediafiles(formData);
  }, []);
  const getMediafiles = (data: any) => {
    dispatch(getMediaFileAction(data)).then((res: any) => {});
  };

  useEffect(() => {
    dispatch(
      getUserResumeAction({
        params: {
          userId: userId,
        },
        success: (res) => {
          setResumeId(res?.resumeId);
          //set skilss
          let temp =
            res?.categories?.map((item: any) => {
              return {
                id: item?.categoryId,
                title: item?.categoryName,
                experinece: item?.experience,
                skillsSets: item?.skills.map((item: any) => {
                  return item;
                }),
              };
            }) || [];
          console.log(temp);
          setSkills(temp);

          //set qualifications
          let temp1 = res?.qualifications?.map((item: any) => {
            return {
              id: item?.qualificationId,
              degreeName: item?.degreeName,
              schoolName: item?.collegeName,
              grade: item?.cgpaOrPerc,
              duration: item?.passingYear,
            };
          });

          setQualifications([...temp1]);
          //set projects

          let temp2 = res?.project?.map((item: any) => {
            return {
              id: item?.projectId,
              name: item?.name,
              description: item?.description,
            };
          });
          setProjects([...temp2]);
          // setQualifications(res?.data?.qualifications);
          // setProjects(res?.data?.project);
          setDetails({
            about: res?.about,
            name: res?.name,
            contact: res?.contact,
            email: res?.email,
            git: res?.githubLink,
            linkedIn: res?.linkedIn,
            twitter: res?.twitter,
            instagram: res?.instagram,
          });
        },
        failure: () => {},
      })
    );
  }, []);

  const onPressAddSkill = () => {
    bottomSheetRef?.current?.show();
  };

  const onPressAddQualification = () => {
    bottomSheetRef2?.current?.show();
  };

  const onPressContinue = () => {
    let payload = {
      user: {
        userId: userId,
      },
      name: details.name,
      about: details.about,
      contact: details.contact,
      instagram: details.instagram,
      linkedIn: details.linkedIn,
      twitter: details.twitter,
      githubLink: details.git,
      categories: skills.map((item: any) => {
        return {
          experience: item.experinece,
          categoryName: item.title,
          skills: item.skillsSets.map((i: any) => {
            return { skillName: i };
          }),
        };
      }),
      qualifications: qualifications.map((item: any) => {
        return {
          degreeName: item.degreeName,
          collegeName: item.schoolName,
          cgpaOrPerc: item.grade,
          passingYear: item.duration,
        };
      }),
      project: projects,
    };
    dispatch(
      addResumeDetailsAction({
        params: payload,
        success: (res) => {
          console.log(res);
        },
        failure: () => {},
      })
    );
  };

  const isChanged = () => {
    if (!resumeDetails) return false;

    const hasBasicChanges =
      details.name !== resumeDetails.name ||
      details.about !== resumeDetails.about ||
      details.contact !== resumeDetails.contact ||
      details.instagram !== resumeDetails.instagram ||
      details.linkedIn !== resumeDetails.linkedIn ||
      details.twitter !== resumeDetails.twitter ||
      details.git !== resumeDetails.githubLink;

    const hasSkillsChanged = skills.length !== resumeDetails.categories?.length;

    const hasQualificationsChanged =
      qualifications.length !== resumeDetails.qualifications?.length;

    const hasProjectsChanged =
      projects.length !== resumeDetails.project?.length;

    return (
      hasBasicChanges ||
      hasSkillsChanged ||
      hasQualificationsChanged ||
      hasProjectsChanged
    );
  };

  const isFormComplete = () => {
    const requiredFields = [
      details.name,
      details.about,
      details.contact,
      details.git,
      details.linkedIn,
      details.twitter,
      details.instagram,
    ];

    const areSkillsFilled = skills.length > 0;
    const areQualificationsFilled = qualifications.length > 0;
    const areProjectsFilled = projects.length > 0;

    return (
      requiredFields.every((val) => val && val.trim() !== "") &&
      areSkillsFilled &&
      areQualificationsFilled &&
      areProjectsFilled
    );
  };

  const onPressUpdate = () => {
    let payload: any = {};

    if (details.name !== resumeDetails?.name) {
      payload.name = details.name;
    }
    if (details.about !== resumeDetails?.about) {
      payload.about = details.about;
    }
    if (details.contact !== resumeDetails?.contact) {
      payload.contact = details.contact;
    }
    if (details.instagram !== resumeDetails?.instagram) {
      payload.instagram = details.instagram;
    }
    if (details.linkedIn !== resumeDetails?.linkedIn) {
      payload.linkedIn = details.linkedIn;
    }
    if (details.twitter !== resumeDetails?.twitter) {
      payload.twitter = details.twitter;
    }
    if (details.git !== resumeDetails?.githubLink) {
      payload.githubLink = details.git;
    }

    if (
      skills.length > 0 &&
      skills.length !== resumeDetails?.categories?.length
    ) {
      payload.categories = skills.map((item: any) => {
        if (item?.hasOwnProperty("categoryId") && !!item.categoryId) {
          return {
            experience: item.experinece,
            categoryId: item.categoryId,
            skills: item.skillsSets.map((i: any) => {
              return { skillName: i };
            }),
          };
        } else {
          return {
            experience: item.experinece,
            categoryName: item.title,
            skills: item.skillsSets.map((i: any) => {
              return { skillName: i };
            }),
          };
        }
      });
    }

    if (
      qualifications.length > 0 &&
      qualifications.length !== resumeDetails?.qualifications?.length
    ) {
      payload.qualifications = qualifications.map((item: any) => {
        if (item?.hasOwnProperty("qualificationId") && !!item.qualificationId) {
          return {
            degreeName: item.degreeName,
            collegeName: item.schoolName,
            cgpaOrPerc: item.grade,
            passingYear: item.duration,
            qualificationId: item.qualificationId,
          };
        } else {
          return {
            degreeName: item.degreeName,
            collegeName: item.schoolName,
            cgpaOrPerc: item.grade,
            passingYear: item.duration,
          };
        }
      });
    }

    if (
      projects.length > 0 &&
      projects.length !== resumeDetails?.project?.length
    ) {
      payload.project = projects;
    }
    if (Object.keys(payload).length > 0) {
      dispatch(
        updateResumeDetailsAction({
          params: {
            resumeId: resumeId,
            ...payload,
          },
          success: (res) => {
            console.log("update resume", res);
            dispatch(
              getUserResumeAction({
                params: { userId: userId },
                success: () => {},
                failure: () => {},
              })
            );
          },
          failure: () => {},
        })
      );
    }
  };

  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  const deleteSkillsSet = (index: number, index1: number) => {
    console.log(index, index1);
    console.log(skills);
    console.log({
      categoryId: skills[index].id,
      skills: [{ skillId: skills[index].skillsSets[index1].skillId }],
    });
    dispatch(
      deleteSkillAction({
        categoryId: skills[index].id,
        skills: [{ skillId: skills[index].skillsSets[index1].skillId }],
      })
    )
      .unwrap()
      .then((res: any) => {
        const newState = [...skills[index].skillsSets];
        newState.splice(index1, 1);
        const newState1 = [...skills];
        newState1[index].skillsSets = newState;
        setSkills(newState1);
      });
  };

  const deleteSkills = (index: number, item: any) => {
    dispatch(
      deleteCategoryAction({
        categoryId: item?.id,
      })
    )
      .unwrap()
      .then((res: any) => {
        const newState = [...skills];
        newState.splice(index, 1);
        setSkills(newState);
      });
  };

  const deleteQualification = (index: number) => {
    dispatch(
      deleteQualificationAction({ qualificationId: qualifications[index].id })
    )
      .unwrap()
      .then((res: any) => {
        const newState = [...qualifications];
        newState.splice(index, 1);
        setQualifications(newState);
      });
  };
  const deleteProject = (index: number) => {
    dispatch(deleteProjectAction({ projectId: projects[index].id }))
      .unwrap()
      .then((res: any) => {
        const newState = [...projects];
        newState.splice(index, 1);
        setProjects(newState);
      });
  };

  const addSkills = (newSkill: any) => {
    setSkills((prevState) => [...prevState, newSkill]);
    bottomSheetRef?.current?.hide();
  };

  const addQualification = (newQualification: any) => {
    setQualifications((prevState) => [...prevState, newQualification]);
    bottomSheetRef2?.current?.hide();
  };

  const addProject = () => {
    // bottomSheetRef1?.current?.show();
    navigation.navigate(SCREEN_NAMES.CommonStack, {
      screen: SCREEN_NAMES.AddProject,
      params: {
        success: (res: any) => {
          let temp = [...projects];
          temp.push(res);
          setProjects(temp);
        },
        failure: () => {},
      },
    });
  };

  const Qualification = () => {
    if (qualifications.length === 0) {
      return (
        <View
          style={{
            height: vw(60),
            width: "100%",
            backgroundColor: Color.white,
            borderRadius: vw(9),
            justifyContent: "center",
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <Column gap={vw(6)}>
            <H9 color={Color.textBlue} bold>
              Qualification
            </H9>
            <H7 fontSize={vw(16)} color={Color.grey}>
              Enter your qualifications
            </H7>
          </Column>
          <Pressable
            onPress={onPressAddQualification}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(20) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
        </View>
      );
    } else {
      return (
        <View
          style={{
            minHeight: vw(60),
            width: "100%",
            gap: vw(6),
            backgroundColor: Color.white,
            borderRadius: vw(9),
            paddingVertical: vw(8),
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <H9 color={Color.textBlue} bold>
            Qualification
          </H9>
          <Pressable
            onPress={onPressAddQualification}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(6) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
          {qualifications.map((item: any, index: number) => (
            <Column
              key={index}
              marginTop={vw(8)}
              backgroundColor={Color.bluishGrey}
              gap={vw(8)}
              paddingHorizontal={vw(6)}
              paddingVertical={vw(8)}
            >
              <Row justifyContent="space-between">
                <Row gap={vw(4)}>
                  <ICONS.business
                    style={{
                      height: vw(18),
                      width: vw(18),
                    }}
                  />
                  <Text
                    style={{
                      color: Color.textBlue,
                      fontSize: vw(14),
                      fontWeight: "600",
                    }}
                  >
                    {item.schoolName}
                  </Text>
                  <View
                    style={{
                      height: vw(20),
                      borderWidth: 0.6,
                      borderColor: Color.blue,
                      backgroundColor: Color.blue,
                    }}
                  />
                  <ICONS.blue_calendar
                    style={{
                      height: vw(15),
                      width: vw(15),
                    }}
                  />
                  <Text
                    style={{
                      color: Color.textBlue,
                      fontSize: vw(14),
                      fontWeight: "600",
                    }}
                  >
                    {item.duration}
                  </Text>
                </Row>
                <Pressable onPress={() => deleteQualification(index)}>
                  <ICONS.trash
                    style={{
                      height: vw(20),
                      width: vw(20),
                    }}
                  />
                </Pressable>
              </Row>
              <View style={{ height: vw(2), backgroundColor: Color.blue }} />
              <Row gap={vw(4)}>
                <ICONS.school
                  style={{
                    height: vw(18),
                    width: vw(18),
                  }}
                />
                <Text
                  style={{
                    color: Color.textBlue,
                    fontSize: vw(14),
                    fontWeight: "600",
                  }}
                >
                  {item.degreeName}
                </Text>
                <View
                  style={{
                    height: vw(20),
                    borderWidth: 0.6,
                    borderColor: Color.blue,
                    backgroundColor: Color.blue,
                  }}
                />

                <Text
                  style={{
                    color: Color.textBlue,
                    fontSize: vw(14),
                    fontWeight: "600",
                  }}
                >
                  {item.grade}
                </Text>
              </Row>
            </Column>
          ))}
        </View>
      );
    }
  };
  const Projects = () => {
    if (projects.length === 0) {
      return (
        <View
          style={{
            height: vw(60),
            width: "100%",
            backgroundColor: Color.white,
            borderRadius: vw(9),
            justifyContent: "center",
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <Column gap={vw(6)}>
            <H9 color={Color.textBlue} bold>
              Projects
            </H9>
            <H7 fontSize={vw(16)} color={Color.grey}>
              Upload Projects
            </H7>
          </Column>
          <Pressable
            onPress={addProject}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(20) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
        </View>
      );
    } else {
      return (
        <View
          style={{
            minHeight: vw(60),
            width: "100%",
            gap: vw(6),
            backgroundColor: Color.white,
            borderRadius: vw(9),
            paddingVertical: vw(8),
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <H9 color={Color.textBlue} bold>
            Projects
          </H9>
          <Pressable
            onPress={() => addProject()}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(6) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
          {projects.map((item: any, index: number) => (
            <Column
              marginTop={vw(8)}
              backgroundColor={Color.bluishGrey}
              gap={vw(8)}
              paddingHorizontal={vw(6)}
              paddingVertical={vw(8)}
            >
              <Row justifyContent="space-between">
                <Row gap={vw(4)}>
                  <ICONS.FolderFilled
                    style={{
                      height: vw(18),
                      width: vw(18),
                    }}
                  />
                  <Text
                    style={{
                      color: Color.textBlue,
                      fontSize: vw(14),
                      fontWeight: "600",
                    }}
                  >
                    {item.name}
                  </Text>
                  {/* <View
                        style={{
                          height: vw(20),
                          borderWidth: 0.6,
                          borderColor: Color.blue,
                          backgroundColor: Color.blue,
                        }}
                      />
                      <Svg
                        Component={ICONS.blue_calendar}
                        style={{
                          height: vw(15),
                          width: vw(15),
                        }}
                      />
                      <Text
                        style={{
                          color: Color.textBlue,
                          fontSize: vw(14),
                          fontWeight: '600',
                        }}>
                        {item.description}
                      </Text> */}
                </Row>
                <Pressable onPress={() => deleteProject(index)}>
                  <ICONS.trash
                    style={{
                      height: vw(20),
                      width: vw(20),
                    }}
                  />
                </Pressable>
              </Row>
              {/* <View style={{height: vw(2), backgroundColor: Color.blue}} /> */}
              {/* <Row gap={vw(4)}>
                    <Svg
                      Component={ICONS.school}
                      style={{
                        height: vw(18),
                        width: vw(18),
                      }}
                    />
                    <Text
                      style={{
                        color: Color.textBlue,
                        fontSize: vw(14),
                        fontWeight: '600',
                      }}>
                      {item.degreeName}
                    </Text>
                    <View
                      style={{
                        height: vw(20),
                        borderWidth: 0.6,
                        borderColor: Color.blue,
                        backgroundColor: Color.blue,
                      }}
                    />
    
                    <Text
                      style={{
                        color: Color.textBlue,
                        fontSize: vw(14),
                        fontWeight: '600',
                      }}>
                      {item.grade}
                    </Text>
                  </Row> */}
            </Column>
          ))}
        </View>
      );
    }
  };

  const Skills = () => {
    if (skills.length === 0) {
      return (
        <View
          style={{
            height: vw(60),
            width: "100%",
            backgroundColor: Color.white,
            borderRadius: vw(9),
            justifyContent: "center",
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <Column gap={vw(6)}>
            <H9 color={Color.textBlue} bold>
              Skills
            </H9>
            <H7 fontSize={vw(16)} color={Color.grey}>
              Add skills
            </H7>
          </Column>
          <Pressable
            onPress={onPressAddSkill}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(20) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
        </View>
      );
    } else {
      return (
        <View
          style={{
            minHeight: vw(60),
            width: "100%",
            gap: vw(6),
            backgroundColor: Color.white,
            borderRadius: vw(9),
            paddingVertical: vw(8),
            paddingHorizontal: 15,
            borderWidth: 1,
            borderColor: error.skillsError
              ? Color.warningRed
              : Color.primaryBlue,
          }}
        >
          <H9 color={Color.textBlue} bold>
            Skills
          </H9>
          <Pressable
            onPress={onPressAddSkill}
            hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
            style={{ position: "absolute", right: vw(20), top: vw(6) }}
          >
            <ICONS.addCircle
              style={{
                height: vw(20),
                width: vw(20),
              }}
            />
          </Pressable>
          {skills.map((item: any, index: number) => (
            <Column
              key={index}
              marginTop={vw(8)}
              backgroundColor={Color.bluishGrey}
              gap={vw(8)}
              paddingHorizontal={vw(6)}
              paddingVertical={vw(8)}
            >
              <Row justifyContent="space-between">
                <Row gap={vw(4)}>
                  <ICONS.school
                    style={{
                      height: vw(18),
                      width: vw(18),
                    }}
                  />
                  <Text
                    style={{
                      color: Color.textBlue,
                      fontSize: vw(14),
                      fontWeight: "600",
                    }}
                  >
                    {item?.title}
                  </Text>
                  <View
                    style={{
                      height: vw(20),
                      borderWidth: 0.6,
                      borderColor: Color.blue,
                      backgroundColor: Color.blue,
                    }}
                  />
                  <ICONS.blue_calendar
                    style={{
                      height: vw(15),
                      width: vw(15),
                    }}
                  />
                  <Text
                    style={{
                      color: Color.textBlue,
                      fontSize: vw(14),
                      fontWeight: "600",
                    }}
                  >
                    {item?.experinece}
                  </Text>
                </Row>
                <Pressable onPress={() => deleteSkills(index, item)}>
                  <ICONS.trash
                    style={{
                      height: vw(20),
                      width: vw(20),
                    }}
                  />
                </Pressable>
              </Row>
              <View style={{ height: vw(2), backgroundColor: Color.blue }} />
              <Row gap={vw(4)} flexWrap="wrap">
                {item?.skillsSets?.map((skill: any, index1: number) => (
                  <Row
                    backgroundColor={Color.white}
                    padding={vw(4)}
                    paddingHorizontal={vw(8)}
                    gap={vw(4)}
                    alignItems="center"
                    borderRadius={100}
                  >
                    <Text
                      style={{
                        color: Color.textBlack,
                        fontSize: vw(14),
                        fontWeight: "400",
                      }}
                    >
                      {skill?.skillName || ""}
                    </Text>
                    <Pressable
                      onPress={() => deleteSkillsSet(index, index1)}
                      hitSlop={{ top: 20, bottom: 10, left: 300, right: 20 }}
                    >
                      <ICONS.cross
                        style={{
                          height: vw(10),
                          width: vw(10),
                        }}
                      />
                    </Pressable>
                  </Row>
                ))}
              </Row>
            </Column>
          ))}
        </View>
      );
    }
  };

  return (
    <SafeAreaView
      style={{
        backgroundColor: Color.white,
        paddingHorizontal: vw(22),
        flex: 1,
      }}
    >
      <GeneralHeader label="Resume Details" />
      <Column gap={vw(4)} marginBottom={vw(13)}>
        <H8 semibold color={Color.textGrey1}>
          Enter the details regarding your resume
        </H8>
      </Column>
      <Spacer />
      <ScrollView>
        <Column gap={vw(14)} marginBottom={vw(13)}>
          <TextInputField
            value={details.name}
            ref={(ref) => {
              inputRefs.current[1] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Add name"
            onIconPress={() => inputRefs.current[1].focus()}
            icon={ICONS.editIcon}
            label="Name"
            onChangeText={(res) => handleOnChange(res, "name")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.nameError}
          />
          <TextInputField
            value={details.about}
            ref={(ref) => {
              inputRefs.current[2] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Write about yourself"
            onIconPress={() => inputRefs.current[2].focus()}
            icon={ICONS.editIcon}
            label="About"
            onChangeText={(res) => handleOnChange(res, "about")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.aboutError}
          />

          {Skills()}
          {Qualification()}
          {Projects()}

          <TextInputField
            value={details.contact}
            ref={(ref) => {
              inputRefs.current[5] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Add contact"
            onIconPress={() => inputRefs.current[5].focus()}
            icon={ICONS.editIcon}
            label="contact"
            onChangeText={(res) => handleOnChange(res, "contact")}
            keyboardType="phone-pad"
            maxLength={10}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <TextInputField
            value={details.git}
            ref={(ref) => {
              inputRefs.current[6] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Enter your profile link"
            onIconPress={() => inputRefs.current[6].focus()}
            icon={ICONS.editIcon}
            label="Github Link"
            onChangeText={(res) => handleOnChange(res, "git")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <TextInputField
            value={details.linkedIn}
            ref={(ref) => {
              inputRefs.current[7] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Enter your profile link"
            onIconPress={() => inputRefs.current[7].focus()}
            icon={ICONS.editIcon}
            label="LinkedIn"
            onChangeText={(res) => handleOnChange(res, "linkedIn")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <TextInputField
            value={details.twitter}
            ref={(ref) => {
              inputRefs.current[8] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Enter your profile link"
            onIconPress={() => inputRefs.current[8].focus()}
            icon={ICONS.editIcon}
            label="Twitter"
            onChangeText={(res) => handleOnChange(res, "twitter")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
          <TextInputField
            value={details.instagram}
            ref={(ref) => {
              inputRefs.current[9] = ref;
            }}
            placeholderTextColor={Color.grey}
            placeholder="Enter your profile link"
            onIconPress={() => inputRefs.current[9].focus()}
            icon={ICONS.editIcon}
            label="Instagram"
            onChangeText={(res) => handleOnChange(res, "instagram")}
            textContainerStyle={{
              paddingTop: vw(10),
              backgroundColor: Color.white,
              height: vw(60),
              borderWidth: 1,
              justifyContent: "space-between",
              borderColor: error.nameError
                ? Color.warningRed
                : Color.primaryBlue,
            }}
            errorText={error.qualificationError}
          />
        </Column>
        <CustomBottomSheet ref={bottomSheetRef} height={vw(500)}>
          <AddSkills addSkills={addSkills} />
        </CustomBottomSheet>
        <CustomBottomSheet ref={bottomSheetRef2} height={vw(570)}>
          <AddQualification addQualification={addQualification} />
        </CustomBottomSheet>
        <CustomBottomSheet
          ref={bottomSheetRef1}
          height={vw(700)}
        ></CustomBottomSheet>
        <Column
          marginTop={vw(20)}
          marginBottom={Platform.OS === "android" ? vw(20) : -vh(20)}
        >
          {resumeId && isChanged() && (
            <BaseButton title="Update" onPress={onPressUpdate} />
          )}
          {!resumeId && <BaseButton title="Save" onPress={onPressContinue} />}

          {resumeId && isFormComplete() && (
            <Pressable
              style={{ marginTop: vw(20), alignSelf: "center" }}
              onPress={() =>
                navigation.navigate(SCREEN_NAMES.CommonStack, {
                  screen: SCREEN_NAMES.SelectResumeTheme,
                })
              }
            >
              <H6 bold color="#5166E9">
                View portfolio
              </H6>
            </Pressable>
          )}
        </Column>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({});

export default ResumeDetails;
