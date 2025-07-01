import {ICONS} from 'assets';
import {GeneralHeader} from 'components/Header';
import {Column, H6, H7, H9, Row, Svg} from 'primitives';
import React from 'react';
import {SectionList, StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTypedSelector} from 'store';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';

const Notifications = () => {
  const {notification} = useTypedSelector(state => state.userReducer);
  console.log('notification', notification);

  // Format dates: Today, Yesterday, or dd/mm/yyyy
  const formatNotificationDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const isSameDay = (d1: Date, d2: Date) =>
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear();

    if (isSameDay(date, today)) return 'Today';
    if (isSameDay(date, yesterday)) return 'Yesterday';

    return date.toLocaleDateString('en-GB'); // dd/mm/yyyy
  };

  // Group notifications by date label
  const groupNotificationsByDate = (notifications: any[]) => {
    const grouped: {[key: string]: any[]} = {};

    // Sort notifications newest to oldest
    const sorted = [...notifications].sort(
      (a, b) =>
        new Date(b.createDate).getTime() - new Date(a.createDate).getTime()
    );

    sorted.forEach(item => {
      const label = formatNotificationDate(item.createDate);
      if (!grouped[label]) grouped[label] = [];
      grouped[label].push(item);
    });

    return Object.entries(grouped).map(([title, data]) => ({title, data}));
  };

  const renderItem = ({item}: any) => {
    return (
      <Row {...styles.itemView} marginBottom={vw(10)}>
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
      <SectionList
        sections={groupNotificationsByDate(notification)}
        keyExtractor={(item) => item.notificationId}
        renderItem={renderItem}
        renderSectionHeader={({section: {title}}) => (
          <Row style={styles.sectionHeader}>
            <H6>{title}</H6>
          </Row>
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
      />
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
  },
  listContainer: {
    flexGrow: 1,
    paddingHorizontal: vw(24),
    gap: vw(20),
    paddingTop: vw(10),
  },
  sectionHeader: {
    marginBottom: vw(8),
    marginTop: vw(16),
  },
  imageIcon: {
    height: vw(62),
    width: vw(62),
  },
  threeDots: {
    height: vw(20),
    width: vw(8),
  },
});
