import toastConfig from 'components/Toast/ToastConfig';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Toast from 'react-native-toast-message';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/lib/integration/react';
import ApplicationNavigator from 'router';
import {persistor, store} from 'store';
import NotificationHelper from 'utils/notificationHelper';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ApplicationNavigator />
        <Toast config={toastConfig} />
        <NotificationHelper />
      </PersistGate>
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
