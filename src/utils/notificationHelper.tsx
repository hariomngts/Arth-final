import notifee from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import {IMAGES} from 'assets';
import React, {useEffect} from 'react';
import {Platform, View} from 'react-native';
import {useTypedDispatch, useTypedSelector} from 'store';
import {setFCMTokenAction} from 'store/slices/auth/action';
import {setFCMTokenToStore} from 'store/slices/auth/authSlice';
import Color from 'themes/colors';

import permissionComponent from './permissions';

// if (Platform.OS === 'android') {
//   PushNotification.createChannel(
//     {
//       channelName: 'Fastgig Notifications Channel',
//       channelId: 'fcm_fallback_notification_channel',
//       channelDescription: 'Fastgig notifications channel',
//     },
//     (created: any) => console.log(`createChannel returned '${created}'`), // (optional) callback returns whether the channel was created, false means it already existed.
//   );
// }

const NotificationHelper = () => {
  const dispatch = useTypedDispatch();
  const {userId} = useTypedSelector((state: any) => state.userReducer);

  const navigateToPage = (notification: any) => {
    // navigate to page
  };

  // PushNotification.configure({
  //   onNotification: (notification: {
  //     userInteraction: any;
  //     finish: (arg0: string) => void;
  //   }) => {
  //     // invoked for forground notification
  //     if (notification?.userInteraction) {
  //       notification.finish('');
  //       // navigateToPage(notification);
  //     }
  //   },
  //   onRegister(token: any) {
  //     // this function invoked when any already existing forground and background notification open from kill mode
  //     PushNotification.popInitialNotification((notification: any) => {
  //       if (notification) {
  //         console.log('notification', notification);
  //         // navigateToPage(notification);
  //       }
  //     });
  //   },

  //   popInitialNotification: false,
  //   requestPermissions: true,
  // });

  const onDisplayNotification = async (remoteMessage: any) => {
    console.log('incoming message', remoteMessage);
    // Create a channel
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    notifee.displayNotification({
      title: remoteMessage.notification?.title,
      subtitle: remoteMessage.notification?.body,
      data: remoteMessage.data,
      android: {
        channelId,
        smallIcon: 'ic_notification_icon',
        color: Color.primaryBlue,
        pressAction: {
          launchActivity: 'default',
          id: 'default',
        },
        groupSummary: true,
        groupId: '123',
      },
    });
  };

  const getFcmToken = async () => {
    // Register the device with FCM
    await messaging().registerDeviceForRemoteMessages();
    // Get the token
    const token = await messaging().getToken();

    console.log('token===', token);
    // Save the token
    dispatch(
      setFCMTokenAction({
        params: {notificationToken: token, userId: userId},
        success: () => {
          dispatch(setFCMTokenToStore(token));
        },
        failure: () => {},
      }),
    );
  };

  const setBackgroundHandler = () => {
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      //TODO: This needs to be handled when we get the push notification for appropriate screen.
      console.log('Message handled in the background!', remoteMessage);
      onDisplayNotification(remoteMessage);
    });
  };

  useEffect(() => {
    permissionComponent
      .requestNotifications()
      .then(res => {
        getFcmToken();
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    setBackgroundHandler();

    messaging().onNotificationOpenedApp(remoteMessage => {
      // invoked from background
      onDisplayNotification(remoteMessage);
      navigateToPage(remoteMessage);
    });

    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          // invoked from kill state
          navigateToPage(remoteMessage);
          // PushNotification.removeAllDeliveredNotifications(); //to check if we need this method or not
        }
      });

    // when the app is in foreground handle notification from here

    messaging().onMessage(async remoteMessage => {
      // eslint-disable-next-line
      onDisplayNotification(remoteMessage);
      // if (remoteMessage?.notification) {
      //   const {title, body, android, data}: any = remoteMessage?.notification;
      //   if (title !== '') {
      //     PushNotification.localNotification({
      //       title: title,
      //       message: body,
      //       color: 'white',
      //       playSound: false,
      //       userInfo: remoteMessage?.data,
      //       channelId: 'fcm_fallback_notification_channel',
      //       picture:
      //         Platform.OS === 'android'
      //           ? android?.imageUrl
      //           : data?.fcm_options?.image,
      //     });
      //   }
      // }
    });

    // return () => {
    //   subscribe();
    // };
  }, []);

  return <React.Fragment />;
};

export default NotificationHelper;
