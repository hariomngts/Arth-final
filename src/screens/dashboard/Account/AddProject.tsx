import {useNavigation, useRoute} from '@react-navigation/native';
import {formDataPostAPI} from 'apiServices/apiServices';
import {ICONS} from 'assets';
import axios from 'axios';
import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {TextInputField} from 'components/Inputs';
import {showErrorToast} from 'components/Toast';
import {
  Column,
  H2,
  H5,
  H6,
  H7,
  Row,
  ScrollView,
  Svg,
  Touchable,
} from 'primitives';
import React, {useCallback, useRef, useState} from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DocumentPicker, {types} from 'react-native-document-picker';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTypedDispatch, useTypedSelector} from 'store';
import {uploadMediaAction} from 'store/slices/auth/action';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';
import {lauchGallery} from 'utils';

const AddProject = () => {
  const inputRefs = useRef<any>([]);
  const route = useRoute();
  const navigation: any = useNavigation();
  const dispatch = useTypedDispatch();
  const [thumbnail, setThumbnail] = useState<any>('');
  const {token} = useTypedSelector(store => store.authReducer);
  const [document, setDocument] = useState([]);
  const [documentDetail, setDocumentDetail] = useState({
    docName: '',
  });
  const [imageDocDetail, setImageDocDetail] = useState<any>({
    docName: '',
    id: '',
  });
  const [details, setDetails] = useState<any>({
    name: '',
    description: '',
    url: '',
    link: '',
  });
  const [error, setError] = useState({
    nameError: '',
    descriptionError: '',
    urlError: '',
    linkError: '',
  });
  const onPresSave = () => {
    let payload = {
      name: details?.name,
      description: details?.description,
      // url: details?.url,
      // link: details?.link,
      projectDoc: document,
      thumbNail: [
        {
          documentId: imageDocDetail?.id,
        },
      ],
    };
    console.log('details', payload);
    route?.params?.success(payload);
    navigation.goBack();
  };

  const handleOnChange = (text: string, type: string) => {
    setDetails((prevState: any) => ({
      ...prevState,
      [type]: text,
    }));
  };

  const onPressImagePicker = () => {
    lauchGallery(
      (res: any) => {
        console.log(res);
        // let response = uploadFile(res);
        // setThumbnail(Platform.OS === 'ios' ? res.sourceURL : res.path);
        let path = Platform.OS === 'ios' ? res?.sourceURL : res?.path;
        const formData: any = new FormData();
        formData.append('file', {
          uri: path,
          type: res?.mime,
          name: res?.filename,
        });

        dispatch(
          uploadMediaAction({
            params: formData,
            success: (response: any) => {
              setImageDocDetail({docName: res?.filename, id: response?.data});
            },
            failure: (res: any) => {
              console.log('res', res);
            },
          }),
        );
      },
      (err: any) => {
        if (err.message === 'File size to big') {
          // showErrorToast({
          //   label: 'Unable To Upload',
          //   description: 'Image is too big. Max file size is upto 5 MB.',
          // });
        }
      },
    );
  };

  /**
   * Open Document picker - (Images & PDF)
   */
  const openPdfPicker = useCallback(async () => {
    try {
      const file = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [types.allFiles],
        allowMultiSelection: false,
      });

      const formData = new FormData();
      formData.append('file', {
        uri: file?.[0].uri,
        name: file?.[0]?.name,
      });
      dispatch(
        uploadMediaAction({
          params: formData,
          success: (response: any) => {
            console.log('res===>>>', response);
            let temp = [...document];
            temp.push({documentId: response.data});
            setDocument(temp);
            setDocumentDetail({
              docName: file?.[0]?.name,
              id: response.data,
            });
          },
          failure: (res: any) => {
            console.log('res', res);
          },
        }),
      );
    } catch (error) {
      console.log('Error ~ openPdfPicker', error);
    }
  }, []);

  return (
    <SafeAreaView>
      <ScrollView
        paddingHorizontal={vw(20)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'space-between',
        }}>
        <GeneralHeader label="Add Project" />
        {/* <H6 alignSelf="center" semibold marginBottom={vw(35)}>
          Link your project
        </H6> */}
        <TextInputField
          value={details.name}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          placeholderTextColor={Color.grey}
          placeholder="Add name to project"
          onIconPress={() => inputRefs.current[1].focus()}
          icon={ICONS.editIcon}
          label="Project Name"
          onChangeText={res => handleOnChange(res, 'name')}
          textContainerStyle={{
            marginVertical: vw(20),
            backgroundColor: Color.white,
            height: vw(60),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
          errorText={error.nameError}
        />
        <TextInputField
          value={details.description}
          ref={ref => {
            inputRefs.current[1] = ref;
          }}
          placeholderTextColor={Color.grey8}
          label="Description"
          placeholder="Add the description of project"
          onChangeText={res => handleOnChange(res, 'description')}
          style={{marginTop: vw(20)}}
          multiline
          textContainerStyle={{
            marginBottom: vw(16),
            backgroundColor: Color.white,
            height: vw(120),
            borderWidth: 1,
            justifyContent: 'space-between',
          }}
        />
        <Touchable
          borderWidth={1}
          onPress={() => openPdfPicker()}
          borderColor={Color.steelBlue}
          padding={5}
          gap={vw(10)}
          borderRadius={vw(15)}
          height={vw(100)}
          alignItems="center"
          justifyContent="center"
          borderStyle="dashed">
          {!!documentDetail?.docName ? (
            <Row gap={vw(15)}>
              <H6>{documentDetail?.docName}</H6>
              <Pressable>
                <Svg
                  Component={ICONS.tabler_trash}
                  style={{height: vw(24), width: vw(24)}}
                />
              </Pressable>
            </Row>
          ) : (
            <>
              <H7>{'Upload project in PDF (max 2 MB)'}</H7>
              <H6 color="#FF9772">Upload</H6>
            </>
          )}
        </Touchable>
        <Row
          alignItems="center"
          alignSelf="center"
          marginTop={vw(30)}
          gap={vw(10)}>
          <View
            style={{
              width: vw(118),
              height: vw(2),
              backgroundColor: '#C0C8F7',
            }}
          />
          <H2 bold color="#C0C8F7">
            or
          </H2>
          <View
            style={{
              width: vw(118),
              height: vw(2),
              backgroundColor: '#C0C8F7',
            }}
          />
        </Row>
        <Column gap={vw(35)} marginTop={vw(35)}>
          <TextInput
            placeholder="Enter project link here"
            style={{
              backgroundColor: Color.white,
              height: vw(40),
              borderRadius: vw(8),
              borderWidth: 1,
              justifyContent: 'space-between',
              borderColor: Color.grey,
              paddingHorizontal: vw(10),
            }}
          />
          <H6 semibold alignSelf="center">
            Add thumbnail
          </H6>
          <Touchable
            borderWidth={1}
            borderColor={Color.steelBlue}
            onPress={() => onPressImagePicker()}
            gap={vw(10)}
            overflow="hidden"
            borderRadius={vw(15)}
            height={vw(100)}
            alignItems="center"
            justifyContent="center"
            borderStyle="dashed">
            {!!imageDocDetail?.docName ? (
              <Row gap={vw(15)}>
                <H6>{imageDocDetail.docName}</H6>
                <Pressable>
                  <Svg
                    Component={ICONS.tabler_trash}
                    style={{height: vw(24), width: vw(24)}}
                  />
                </Pressable>
              </Row>
            ) : (
              <>
                <H7>Upload png, jpeg (max 2 MB)</H7>
                <H6 color="#FF9772">Upload</H6>
              </>
            )}
          </Touchable>
        </Column>
        <Column marginTop={vw(50)} paddingHorizontal={vw(20)}>
          <BaseButton
            title="save"
            fontSize={vw(20)}
            bold
            onPress={() => {
              onPresSave();
            }}
          />
        </Column>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddProject;

const styles = StyleSheet.create({});
