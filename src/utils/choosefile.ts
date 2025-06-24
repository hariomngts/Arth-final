import {Linking} from 'react-native';
import ImageCropPicker from 'react-native-image-crop-picker';

import {showAlert} from './common';
import permissionComponent from './permissions';

const showError = (type: number) => {
  showAlert(
    type === 1 ? 'Access Denied Camera' : 'Access Denied Gallery',
    'Go To Settings',
    () => {
      Linking.openSettings()
        .then(() => {})
        .catch(() => {});
    },
  );
};

let imageOptions: any = {
  width: 500,
  height: 500,
  cropping: true,
  mediaType: 'video',
  showCropGuidelines: false,
  freeStyleCropEnabled: true,
};
const launchCamera = async (successCallback: any, failureCallback: any) => {
  permissionComponent.Camera(
    async (status: any) => {
      if (status) {
        try {
          const result: any = await ImageCropPicker.openCamera(imageOptions);
          if (result?.size > 5000010) {
            failureCallback({message: 'File size to big'});
          } else {
            successCallback(result);
          }
        } catch (error: any) {
          failureCallback(error);
        }
      } else {
        showError(1);
        failureCallback();
      }
    },
    () => {},
  );
};

const lauchGallery = async (successCallback: any, failureCallback: any) => {
  permissionComponent.Gallery(
    async (status: any) => {
      if (status) {
        try {
          const result: any = await ImageCropPicker.openPicker(imageOptions);
          if (result?.size > 5000010) {
            failureCallback({message: 'File size to big'});
          } else {
            successCallback(result);
          }
        } catch (error: any) {
          failureCallback(error);
        }
      } else {
        showError(2);
        failureCallback();
      }
    },
    () => {},
  );
};
export {launchCamera, lauchGallery};
