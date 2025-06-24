import DeviceInfo from 'react-native-device-info';

import AppLog from '@/utils/logging';

const Device = {
  getVersion: () => {
    return DeviceInfo.getVersion();
  },
  // https://github.com/react-native-device-info/react-native-device-info#getuniqueid
  getUniqueDeviceId: () =>
    DeviceInfo.getUniqueId()
      .then(id => {
        if (id !== undefined || id !== '') {
          return Promise.resolve(id);
        } else return Promise.resolve('');
      })
      .catch(err => {
        AppLog.warn('GET_DEVICE_ID_FAILURE', err);
        return Promise.resolve('');
      }),
  getDeviceId: () => {
    console.log('DeviceInfo.getDeviceId()', DeviceInfo.getDeviceId());
    return DeviceInfo.getDeviceId();
  },
  getBuildNumber: () => {
    return DeviceInfo.getBuildNumber();
  },
  getDeviceToken: () =>
    DeviceInfo.getDeviceToken()
      .then(token => {
        AppLog.debug('getDeviceToken===>', token);
        if (token !== undefined || token !== '') {
          if (token === 'unknown') return Promise.resolve('');
          return Promise.resolve(token);
        }
        return Promise.resolve('');
      })
      .catch(err => {
        AppLog.warn('GET_DEVICE_TOKEN_FAILURE', err);
        return Promise.resolve('');
      }),
};

export default Device;
