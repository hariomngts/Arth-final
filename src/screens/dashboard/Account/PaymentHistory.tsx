import {GeneralHeader} from 'components/Header';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTypedDispatch, useTypedSelector} from 'store';
import {getPaymentHistoryAction} from 'store/slices/user/action';

const PaymentHistory = () => {
  const dispatch = useTypedDispatch();
  const {userId} = useTypedSelector(state => state.userReducer);
  const [data, setData] = useState([]);
  useEffect(() => {
    dispatch(getPaymentHistoryAction({userId, page: '1', limit: '10'}))
      .unwrap()
      .then((res: any) => {
        setData(res?.data);
      })
      .catch((err: any) => {});
  }, []);

  return (
    <SafeAreaView>
      <GeneralHeader label={'Payment History'} />
    </SafeAreaView>
  );
};

export default PaymentHistory;

const styles = StyleSheet.create({});
