import {CommonActions, useNavigation, useRoute} from '@react-navigation/native';
import {nanoid} from '@reduxjs/toolkit';
import {BASE_URL, publicApi} from 'apiServices/apiServices';
import ENDPOINTS from 'apiServices/endpoints';
import {saveDocumentsAPi} from 'apiServices/modules/authApi';
import {ICONS} from 'assets';
import axios from 'axios';
import {BaseButton, NavButton} from 'components/Button';
import {BaseInput} from 'components/Inputs';
import ProgressIndicator from 'components/ProgressIndicator';
import {showErrorToast, showSuccessToast} from 'components/Toast';
import {useSimpleReducer} from 'hooks/state';
import {t} from 'i18next';
import {Column, H3, H7, Image, Row, Spacer, Svg, Touchable} from 'primitives';
import React, {useCallback, useState} from 'react';
import {Platform, SafeAreaView} from 'react-native';
// import RNBlobUtil from 'react-native-blob-util';
import RNBlobUtil from 'react-native-blob-util';

import DocumentPicker, {types} from 'react-native-document-picker';
import FileViewer from 'react-native-file-viewer';
import RNFS, {StatResult} from 'react-native-fs';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Screen} from 'react-native-screens';
import {useDispatch} from 'react-redux';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedSelector} from 'store';
import {logoutUser} from 'store/slices/auth/authSlice';
import Color from 'themes/colors';
import {isIOS, normalize} from 'themes/metrics';


const DocumentDetail = () => {
  const navigation = useNavigation();
  const routeParams = useRoute<any>()?.params;
  const handleOnChange = (text: string, type: string) => {};
  const dispatch = useDispatch();
  const [state, updateState] = useState({
    doc1: {name: '', uri: '', id: ''},
    doc2: {name: '', uri: '', id: ''},
    doc3: {name: '', uri: '', id: ''},
  });
  const {token} = useTypedSelector(store => store.authReducer);
  console.log("token", token);
  



  const getRealPath = async (uri: string): Promise<string> => {
    if (!uri) return '';
  
    if (Platform.OS === 'android' && uri.startsWith('content://')) {
      try {
        // Try to stat and get actual path
        const stat = await RNBlobUtil.fs.stat(uri);
        return stat.path;
      } catch (err) {
        console.log('stat failed, fallback to readFile:', err);
  
        const base64Data = await RNBlobUtil.fs.readFile(uri, 'base64'); // ✅ this is correct
        const destPath = `${RNBlobUtil.fs.dirs.DocumentDir}/temp_${Date.now()}.tmp`;
  
        await RNBlobUtil.fs.writeFile(destPath, base64Data, 'base64'); // ✅ now this works
  
        return destPath;
      }
    }
  
    return uri;
  };
  
  
  const uploadFile = async (file: any, id: number) => {
    try {
      const uri = await getRealPath(file?.[0]?.uri);
  
      const formData = new FormData();
      formData.append("file", {
        uri: file?.[0].uri,
        name: file?.[0]?.name,
        type: file?.[0]?.type || 'application/octet-stream', // default type if unknown
      });
  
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

  
      if (response) {
        updateState(prev => ({
          ...prev,
          [`doc${id}`]: {
            name: file?.[0]?.name,
            uri,
            id: response?.data,
          },
        }));
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      showErrorToast({label: 'Error', description: error.message});
    }
  };

  /**
   * Open Document picker - (Images & PDF)
   */
  const openPdfPicker = useCallback(async (id: number) => {
    try {
      const file = await DocumentPicker.pick({
        presentationStyle: 'fullScreen',
        type: [
          types.doc,
          types.pdf,
          types.images,
          types.docx,
          types.xls,
          types.xlsx,
        ],
        allowMultiSelection: false,
      });

      const config = {
        'Content-Type': 'application/octet-stream',
      };
      console.log('file ', file);
      uploadFile(file, id);
    } catch (error) {
      console.log('Error ~ openPdfPicker', error);
    }
  }, []);

  const openPdfFile = (file: any, extension = 'pdf', fileName = '') => {
    const localFile = `${RNFS.DocumentDirectoryPath}/${
      fileName.length > 0 ? fileName : 'temporary'
    }.${extension}`;

    const options = {
      // fromUrl: file?.url,
      fromUrl:
        'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      // '3719c3b9-19cd-4b83-b7fa-8927529d04f3',
      toFile: localFile,
    };
    RNFS.downloadFile(options)
      .promise.then(() => FileViewer.open(localFile))
      .catch(error => {
        console.log('Trying to open file failed: ', error);
        // showErrorToast('Failed to open file');
      });
  };

  const onPressContinue = async () => {
    let payload = {
      policyProofId: routeParams.policyProofId,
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
    try {
      const response = await saveDocumentsAPi(payload);
      if (response) {
        showSuccessToast({
          label: 'Success',
          description: 'Details saved successfully!',
        });
        navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              {
                name: 'Dashboard',
              },
            ],
          }),
        );
        // navigation.navigate(SCREEN_NAMES.Dashboard);
      }
    } catch (error) {}
    console.log('payload', payload);
    // checkError();
    // navigation.navigate('');
  };

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <KeyboardAwareScrollView
        contentContainerStyle={{paddingHorizontal: normalize(20)}}>
        <NavButton
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              dispatch(logoutUser());
              // firebaseSignout()
              navigation.dispatch(
                CommonActions.reset({
                  index: 1,
                  routes: [{name: 'AuthStack', params: {screen: 'Login'}}],
                }),
              );
            }
          }}
          marginLeft={normalize(24)}
        />
        <ProgressIndicator step={3} />
        <Spacer large />
        <H3>Supporting Documents</H3>
        <Spacer />
        <H7 light>Enter your Employee Provident Fund details</H7>
        <Spacer />
        <Row>
          <Touchable
            {...{marginTop: normalize(16), width: '78%', zIndex: 1}}
            onPress={() => {
              // openPdfFile();
            }}>
            <BaseInput
              isPng
              editable={false}
              leftIcon={state.doc1.name ? ICONS.pdf : ''}
              onChangeText={res => handleOnChange(res, 'name')}
              value={state.doc1.name || ''}
              placeholder={'Please submit last payslip*'}
              style={{fontSize: 12}}
              textContainerStyle={{
                borderColor:
                  // error.nameError
                  //   ? Color.warningRed
                  //   :
                  Color.primaryBlue,
              }}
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
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#5166E9',
            }}>
            <Svg style={{height: 16, width: 16}} Component={ICONS.upload} />
          </Touchable>
        </Row>

        <Row>
          <BaseInput
            editable={false}
            isPng
            onChangeText={res => handleOnChange(res, 'name')}
            leftIcon={state.doc2.name ? ICONS.pdf : ''}
            value={state.doc2.name || ''}
            placeholder={'Please submit last payslip*'}
            style={{fontSize: 12}}
            textContainerStyle={{
              marginTop: normalize(16),
              width: '78%',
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
              alignSelf: 'center',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#5166E9',
            }}>
            <Svg style={{height: 16, width: 16}} Component={ICONS.upload} />
          </Touchable>
        </Row>

        <Row>
          <BaseInput
            editable={false}
            isPng
            onChangeText={res => handleOnChange(res, 'name')}
            leftIcon={state.doc3.name ? ICONS.pdf : ''}
            value={state.doc3.name || ''}
            placeholder={'Please submit payslip* of last organistion'}
            style={{fontSize: 12}}
            textContainerStyle={{
              marginTop: normalize(16),
              width: '78%',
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
              alignSelf: 'center',
              marginTop: 10,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#5166E9',
            }}>
            <Svg style={{height: 16, width: 16}} Component={ICONS.upload} />
          </Touchable>
        </Row>
      </KeyboardAwareScrollView>
      <Column paddingHorizontal={normalize(24)} paddingVertical={normalize(16)}>
        <BaseButton
          bold
          title="Next"
          paddingHorizontal={24}
          onPress={onPressContinue}
        />
        {!isIOS && <Spacer />}
      </Column>
    </SafeAreaView>
  );
};

export default DocumentDetail;
