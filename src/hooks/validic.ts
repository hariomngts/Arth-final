// /* eslint-disable import/no-extraneous-dependencies */
// import { useEffect } from 'react';
// import ValidicSession, {
//   ValidicLog,
//   ValidicSessionEvents,
// } from 'react-native-validic-session';
// import ValidicHealthKit, {
//   ValidicHealthKitEvents,
// } from 'react-native-validic-aggregator-ios';

// import { ValidicFitEvents } from 'react-native-validic-aggregator-fit';

// import { isIOS } from 'utils/platform';
// import {
//   PeripheralErrorEventOptions,
//   PeripheralEventOptions,
//   PeripheralReadEventOptions,
//   ValidicBluetoothEmitter,
// } from 'react-native-validic-ble';
// import { showSuccessToast } from 'components/Toast';
// import { t } from 'i18next';

// interface Props {
//   isHealthKitConnected: boolean;
//   setHealthKitConnection: (status: boolean) => void;
//   isGoogleFitConnected: boolean;
//   setGoogleFitConnection: (status: boolean) => void;
// }

// function useValidic({
//   isHealthKitConnected,
//   setHealthKitConnection,
//   isGoogleFitConnected,
//   setGoogleFitConnection,
// }: Props) {
//   const observeHealthKit = () => {
//     ValidicHealthKit.observeCurrentSubscriptions();
//     console.log('Observering subscriptions');
//   };

//   const addiOSListeners = () => {
//     ValidicHealthKitEvents.addListener(
//       'validic:healthkit:onrecords',
//       (summary) => {
//         if (summary && !isHealthKitConnected) {
//           setHealthKitConnection(true);
//         }
//         console.log(summary);
//       },
//     );
//     console.log('listening on ios');
//   };

//   const addBluetoothListeners = () => {
//     ValidicBluetoothEmitter.addListener(
//       'validic:ble:onbackgroundread',
//       (results: PeripheralReadEventOptions) => {
//         ValidicSession.submitRecords(results.records)
//           .then((res) => console.log('>>>>>>>>res', res))
//           .catch((err) => console.log('>>>>>>>>>>>>>>>err', err));
//         showSuccessToast({
//           label: t('success'),
//           description: t('glucose_synced_successfully'),
//         });
//         console.log('>>>>>>>>>>>>>bgRead', results);
//       },
//     );

//     ValidicBluetoothEmitter.addListener(
//       'validic:ble:onbackgrounderror',
//       (e: PeripheralErrorEventOptions) => {
//         console.log('>>>>>>>>>>>>>>>>bgError', e);
//       },
//     );

//     ValidicBluetoothEmitter.addListener(
//       'validic:ble:onbackgroundfound',
//       (result: PeripheralEventOptions) => {
//         console.log('>>>>>>>>>>>>>>>>>bgFound', result);
//       },
//     );
//   };

//   const addGoogleFitListeners = () => {
//     ValidicFitEvents.addListener('validic:fit:onrecords', (summary) => {
//       if (summary && !isGoogleFitConnected) {
//         setGoogleFitConnection(true);
//       }
//       console.log('>>>>>>>>>>summary', summary);
//     });
//     ValidicFitEvents.addListener('validic:fit:onerror', (error) => {
//       console.log('>>>>>>>>>>error', error);
//     });
//   };

//   useEffect(() => {
//     ValidicLog.enable();

//     ValidicSessionEvents.addListener(
//       'validic:session:onsuccess',
//       (record: any) => {
//         console.log('session success');
//         console.log(record);
//       },
//     );

//     ValidicSessionEvents.addListener(
//       'validic:session:onerror',
//       (callback: any) => {
//         console.warn(callback);
//       },
//     );

//     if (isIOS) {
//       addiOSListeners();
//       observeHealthKit();
//     } else {
//       addGoogleFitListeners();
//     }

//     addBluetoothListeners();

//     return () => {
//       ValidicSessionEvents.removeAllListeners('validic:session:onsuccess');
//       ValidicSessionEvents.removeAllListeners('validic:session.onerror');

//       if (isIOS) {
//         ValidicHealthKitEvents.removeAllListeners('validic:healthkit:onerror');
//         ValidicHealthKitEvents.removeAllListeners(
//           'validic:healthkit:onrecords',
//         );
//       } else {
//         ValidicFitEvents.removeAllListeners('validic:fit:onrecords');
//         ValidicFitEvents.removeAllListeners('validic:fit:onerror');
//       }

//       ValidicBluetoothEmitter.removeAllListeners(
//         'validic:ble:onbackgroundread',
//       );
//       ValidicBluetoothEmitter.removeAllListeners(
//         'validic:ble:onbackgrounderror',
//       );
//       ValidicBluetoothEmitter.removeAllListeners(
//         'validic:ble:onbackgroundfound',
//       );
//     };
//   }, []);
// }

// export { useValidic };
