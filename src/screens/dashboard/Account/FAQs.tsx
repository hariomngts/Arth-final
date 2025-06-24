import {GeneralHeader} from 'components/Header';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

const FAQs = () => {
  return (
    <SafeAreaView>
      <GeneralHeader label={'FAQ’s'} />
    </SafeAreaView>
  );
};

export default FAQs;

const styles = StyleSheet.create({});
