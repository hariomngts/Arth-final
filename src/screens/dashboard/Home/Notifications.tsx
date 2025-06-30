import {ICONS} from 'assets';
import {GeneralHeader} from 'components/Header';
import {Column, H5, H6, H7, H8, H9, Row, ScrollView, Svg} from 'primitives';
import React from 'react';
import {FlatList, SectionList, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTypedSelector} from 'store';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const Notifications = () => {
  const {notification} = useTypedSelector(state => state.userReducer);
  console.log('notification', notification);
  const renderItem = ({item}: any) => {
    return (
      <Row {...styles.itemView} marginBottom={vw(10)}>
        {/* <Svg Component={ICONS.greenTick} style={styles.tickIcn} /> */}
        <Svg
          Component={ICONS.notificationDummyPlaceholder}
          style={styles.imageIcon}
        />
        <Column width={vw(233)} gap={vw(6)}>
          <H7 semibold>{item?.title}</H7>
          <H9>{item?.body}</H9>
        </Column>
        <Column gap={vw(10)} alignItems="center">
          <H9 color="#000">1H</H9>
          <Svg Component={ICONS.threeDots} style={styles.threeDots} />
        </Column>
      </Row>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label={'Notifications'} />
      <FlatList
        data={notification}
        renderItem={renderItem}
        keyExtractor={(item, index) => item + index}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
      {/* <SectionList
        showsVerticalScrollIndicator={false}
        sections={sectionData}
        key={sectionData.length}
        stickySectionHeadersEnabled={false}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={({section}) => <H6>{section.title}</H6>}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      /> */}
    </SafeAreaView>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  itemView: {
    height: vw(76),
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: vw(10),
    paddingHorizontal: vw(16),
    // backgroundColor: Color.lightGrey,
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: vw(24),
    gap: vw(20),
  },
  imageIcon: {
    height: vw(62),
    width: vw(62),
  },
  tickIcn: {
    height: vw(16),
    width: vw(16),
  },
  threeDots: {
    height: vw(20),
    width: vw(8),
  },
});

const sectionData = [
  {
    title: 'Today',
    data: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'],
  },
  {
    title: 'Yesterday',
    data: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'],
  },
  {
    title: '20/04/2024',
    data: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'],
  },
];
