import {useRoute} from '@react-navigation/native';
import {getSpecificSubscription} from 'apiServices/modules/userApi';
import {ICONS} from 'assets';
import {GeneralHeader} from 'components/Header';
import moment from 'moment';
import {Column, H7, H8, H9, Row, Svg} from 'primitives';
import React, {useEffect, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useTypedDispatch, useTypedSelector} from 'store';
import {
  getInvoiceStatusDetailAction,
  getSpecificSubscriptionAction,
} from 'store/slices/user/action';
import Color from 'themes/colors';
import {vh, vw} from 'themes/metrics';

const SubscribePlans = () => {
  const route = useRoute();
  const dispatch = useTypedDispatch();
  const [activeIndex, setActiveIndex] = useState(0);
  const [titleIndex, setTitleIndex] = useState(0);
  const {myPlans} = useTypedSelector(state => state.userReducer);
  const [planDetail, setPlanDetail] = useState({});
  const [invoiceDetail, setInvoiceDetail] = useState([]);
  let plan = myPlans?.find((item: any) => !!item?.subscriptionTableId);
  const getPlansDetail = () => {
    dispatch(
      getSpecificSubscriptionAction({
        subscriptionTableId: plan?.subscriptionTableId,
      }),
    )
      .unwrap()
      .then(res => {
        setPlanDetail(res);
        setInvoiceDetail(res?.invoices);
        console.log(res);
      })
      .catch(err => {
        console.log(err);
      });
  };

  useEffect(() => {
    // debugger;
    titleIndex > 0
      ? dispatch(
          getInvoiceStatusDetailAction({
            subscriptionTableId: plan?.subscriptionTableId,
            status:
              titleIndex === 1
                ? 'Bounced'
                : titleIndex === 2
                ? 'Pending'
                : 'Cleared',
          }),
        )
          .unwrap()
          .then(res => {
            setInvoiceDetail(res);
            console.log(res);
          })
          .catch(err => {
            console.log(err);
          })
      : setInvoiceDetail(planDetail?.invoices || []);
  }, [titleIndex]);

  useEffect(() => {
    getPlansDetail();
    if (plan?.name === 'Gold') {
      setActiveIndex(0);
    } else if (plan?.name === 'Silver') {
      setActiveIndex(1);
    } else {
      setActiveIndex(2);
    }
  }, [plan]);

  const renderCard = (first: string, second: string, third: any) => {
    return (
      <Column {...styles.card}>
        <Row gap={vw(5)}>
          <Svg Component={third} style={styles.icon} />
          <H9 semibold color={'#5166E9'}>
            {first}
          </H9>
        </Row>
        <H8 bold color="#515151">
          {second}
        </H8>
      </Column>
    );
  };

  const renderRows = (first: string, second: string, third: any) => {
    return (
      <Row
        borderBottomWidth={1}
        gap={vw(5)}
        height={vh(30)}
        borderBottomColor={'rgba(0, 0, 0, 0.16)'}>
        <Row width={vw(125)} padding={vw(5)}>
          <H7 width={vw(125)} numberOfLines={1} color={'rgba(61, 61, 61, 1)'}>
            {first}
          </H7>
        </Row>
        <Row width={vw(130)} padding={vw(5)}>
          <H7 width={vw(130)} numberOfLines={1} color={'rgba(61, 61, 61, 1)'}>
            {second}
          </H7>
        </Row>
        <Row
          width={vw(130)}
          padding={vw(5)}
          backgroundColor={
            third === 'Cleared'
              ? '#C3FFC6'
              : third === 'Bounced'
              ? '#FFD1CC'
              : '#E9EBFC'
          }
          height={'100%'}
          width={'100%'}>
          <H7 width={vw(130)} numberOfLines={1} color={'rgba(61, 61, 61, 1)'}>
            {third}
          </H7>
        </Row>
      </Row>
    );
  };

  return (
    <View style={styles.main}>
      <LinearGradient
        style={styles.headerView}
        start={{x: 0, y: 0}}
        colors={
          activeIndex === 0
            ? ['#FDD540', '#FDA81D', '#FB8D09']
            : activeIndex === 1
            ? ['#D5D5D5', '#C4C4C4']
            : ['#FFA453', '#E88022', '#D96903']
        }>
        <GeneralHeader
          label="Gold Tier Workforce Aid Trust"
          labelStyle={{
            color: activeIndex === 1 ? 'rgba(75, 85, 99, 1)' : Color.white,
            fontWeight: 'bold',
          }}
        />
      </LinearGradient>

      <Row
        gap={vh(20)}
        marginHorizontal={vw(20)}
        paddingTop={vh(58)}
        flexWrap="wrap">
        {renderCard(
          'Name of customer',
          planDetail.customerName,
          ICONS.profileCard,
        )}
        {renderCard(
          'Full Relief Request Amount',
          planDetail?.fullClaimAmount,
          ICONS.infoCard,
        )}
        {renderCard(
          'Monthly Support Subscription',
          planDetail?.amount,
          ICONS.rupeeCard,
        )}
        {renderCard(
          'Next Support Subscription date',
          moment(planDetail?.chargeAt).format('DD-MM-YYYY'),
          ICONS.calendarCard,
        )}
        {renderCard(
          'Support Subscription Pending',
          planDetail?.remainingCount,
          ICONS.rupeeCard,
        )}
        {renderCard(
          'Support Subscription Bounced',
          planDetail?.premiumBounced,
          ICONS.rupeeCard,
        )}
      </Row>
      <Column paddingHorizontal={vw(20)}>
        <H7 bold color="#5166E9" marginTop={vh(20)} marginBottom={vh(14)}>
          {'Monthly Distribution'}
        </H7>
        <Column>
          <Row gap={vw(6)}>
            {TitleList.map((item, index) => (
              <Pressable onPress={() => setTitleIndex(index)}>
                <LinearGradient
                  style={styles.titleCard}
                  start={{x: 0, y: 0}}
                  colors={
                    titleIndex === index
                      ? activeIndex === 0
                        ? ['#FDD540', '#FDA81D', '#FB8D09']
                        : activeIndex === 1
                        ? ['#D5D5D5', '#C4C4C4']
                        : ['#FFA453', '#E88022', '#D96903']
                      : ['#fff', '#fff']
                  }
                  key={item.id}>
                  <H7 bold color={'#1E1E1E'}>
                    {item.title}
                  </H7>
                </LinearGradient>
              </Pressable>
            ))}
          </Row>
          <Column
            borderRadius={vw(5)}
            overflow="hidden"
            marginTop={vh(15)}
            backgroundColor={'#fff'}>
            <Row
              backgroundColor={'rgba(81, 102, 233, 1)'}
              paddingLeft={vw(5)}
              height={vh(30)}
              gap={vw(5)}>
              {/* {SubTitleList.map((item, index) => {
                return ( */}
              <Row width={vw(125)} alignItems="center">
                <H8 medium color={'#fff'}>
                  {'Date'}
                </H8>
              </Row>
              <Row width={vw(130)} alignItems="center">
                <H8 medium color={'#fff'}>
                  {'Support Subscription Amount'}
                </H8>
              </Row>
              <Row width={vw(130)} alignItems="center">
                <H8 medium color={'#fff'}>
                  {'Support Subscription Status'}
                </H8>
              </Row>
              {/* );
              })} */}
            </Row>
            {invoiceDetail?.map((item: any) => {
              return renderRows(
                item.month,
                item.premiumAmount,
                item.premiumStatus,
              );
            })}
          </Column>
        </Column>
      </Column>
    </View>
  );
};

const TitleList = [
  {id: 1, title: 'All Months'},
  {id: 2, title: 'Bounced'},
  {id: 3, title: 'Pending'},
  {id: 4, title: 'Cleared'},
];
const SubTitleList = [
  {id: 1, title: 'Date'},
  {id: 2, title: 'Support Subscription Amount'},
  {id: 3, title: 'Support Subscription Status'},
];

export default SubscribePlans;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  icon: {
    width: vw(22),
    height: vw(22),
  },
  headerView: {
    height: vh(142),
    width: '100%',
    paddingTop: vh(50),
  },
  card: {
    height: vh(87),
    width: vw(182),
    paddingVertical: vh(12),
    paddingHorizontal: vw(8),
    borderRadius: vw(5),
    gap: vw(12),
    backgroundColor: '#F7F7F7',
  },
  titleCard: {
    width: vw(96),
    height: vw(29),
    borderRadius: vw(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
