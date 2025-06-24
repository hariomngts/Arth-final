import messaging from '@react-native-firebase/messaging';
import Logger from '@service/logger';
/* eslint-disable no-nested-ternary */
import {PermissionsAndroid, Platform} from 'react-native';
import {
  PERMISSIONS,
  RESULTS,
  check,
  request,
  requestMultiple,
} from 'react-native-permissions';
const isGranted = (result: any) => result === RESULTS.GRANTED;
const isDenied = (result: any) => result === RESULTS.DENIED;

// @ts-ignore // no type script available for constants.Release.
const CurrentVersion = parseInt(`${Platform.constants.Release}`, 10);

const permissionComponent = {
  Camera: (cb: any, err: any) => {
    requestMultiple(
      Platform.OS === 'ios'
        ? [PERMISSIONS.IOS.CAMERA]
        : [PERMISSIONS.ANDROID.CAMERA],
    )
      .then((res: any) => {
        let result =
          Platform.OS === 'android'
            ? res[PERMISSIONS.ANDROID.CAMERA]
            : res[PERMISSIONS.IOS.CAMERA];
        let status = true;
        switch (result) {
          case RESULTS.UNAVAILABLE:
            break;
          case RESULTS.DENIED:
            status = false;
            break;
          case RESULTS.GRANTED:
            break;
          case RESULTS.BLOCKED:
            status = false;
            break;
          default:
            status = true;
        }
        cb(status);
      })
      .catch(() => {
        err();
      });
  },
  Gallery: (cb: any, err: any) => {
    requestMultiple(
      Platform.OS === 'android'
        ? CurrentVersion <= 12
          ? [
              PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
              PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
            ]
          : [PERMISSIONS.ANDROID.READ_MEDIA_IMAGES]
        : [
            PERMISSIONS.IOS.PHOTO_LIBRARY,
            PERMISSIONS.IOS.PHOTO_LIBRARY_ADD_ONLY,
          ],
    )
      .then((res: any) => {
        let result =
          Platform.OS === 'android'
            ? CurrentVersion <= 12
              ? res[PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE]
              : res[PERMISSIONS.ANDROID.READ_MEDIA_IMAGES]
            : res[PERMISSIONS.IOS.PHOTO_LIBRARY];
        let status = true;
        switch (result) {
          case RESULTS.UNAVAILABLE:
            break;
          case RESULTS.DENIED:
            status = false;
            break;
          case RESULTS.GRANTED:
            break;
          case RESULTS.BLOCKED:
            status = false;
            break;
          default:
            status = true;
        }
        cb(status);
      })
      .catch(() => {
        err();
      });
  },
  // iOS only
  // https://github.com/react-native-community/react-native-permissions#requestnotifications
  requestNotifications: async () => {
    try {
      if (Platform.OS === 'ios') {
        // Request iOS permission
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        return enabled;
      }
      if (Platform.OS === 'android') {
        // Request Android permission (For API level 33+, for 32 or below is not required)
        const res = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        return res;
      }
      return true;
    } catch (err) {
      Logger.error(err);
      return false;
    }
  },

  // Android 13 compatibility only
  enableAndroid13Notifications: async (callback: any) => {
    try {
      const result = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
      if (isGranted(result)) {
        Logger.info('Notification permission granted');
      } else if (isDenied(result)) {
        const resultPermission = await request(
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
        );
        Logger.debug('Notification permission denied');
        if (isGranted(resultPermission) && callback) {
          callback();
        }
      } else {
        Logger.debug('Notification permission is not determined');
      }
    } catch (error) {
      Logger.error('Error checking notification permission:', error);
    }
  },

  // // iOS only
  checkNotification: async () => {
    try {
      const authStatus = await messaging().hasPermission();
      return authStatus;
      // Logger.debug(`(Permissions) Check notifications`);
      // const { status } = await checkNotifications();
      // Logger.debug(`(Permissions) Notifications status: ${status}`);
      // return isGranted(status);
    } catch (err) {
      Logger.error(err);
      return false;
    }
  },
};

export default permissionComponent;
