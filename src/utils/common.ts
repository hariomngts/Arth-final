import {showErrorToast} from 'components/Toast';
import i18n, {t} from 'i18next';
import {Alert} from 'react-native';
// eslint-disable-next-line import/no-unresolved

interface errorToastType {
  message: string;
  label?: string;
  show: boolean;
  code: any;
}
const showAlert = (
  alertMessage: string,
  okText: string,
  okFunction: Function,
) => {
  Alert.alert('', alertMessage, [
    {
      text: okText,
      onPress: () => okFunction(),
    },
    {
      style: 'destructive',
      text: 'Cancel',
    },
  ]);
};

function showToastMessage(payload: errorToastType) {
  const {message, label, show, code} = payload;
  if (show) {
    if (code === 'ERR_NETWORK') {
      showErrorToast({
        label: label || i18n.t('error'),
        description: i18n.t('internet_connection'),
      });
    } else {
      showErrorToast({label: label || i18n.t('error'), description: message});
    }
  }
}

function getPartOfDay() {
  const currentDate = new Date();
  const currentHour = currentDate.getHours();
  let partsOfDay;

  if (currentHour >= 0 && currentHour < 12) {
    partsOfDay = t('morning');
  } else if (currentHour >= 12 && currentHour < 16) {
    partsOfDay = t('afternoon');
  } else if (currentHour >= 16 && currentHour < 20) {
    partsOfDay = t('evening');
  } else {
    partsOfDay = t('night');
  }
  return partsOfDay;
}

async function delay(milliseconds: number) {
  return new Promise(resolve => {
    setTimeout(resolve, milliseconds);
  });
}

export {showAlert, showToastMessage, getPartOfDay, delay};
