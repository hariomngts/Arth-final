import {BaseButton} from 'components/Button';
import {GeneralHeader} from 'components/Header';
import {Column, H6, H8, H9, Row, Svg, Touchable} from 'primitives';
import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTypedDispatch, useTypedSelector} from 'store';
import {
  addExtraChargesAction,
  getExtraChargesAction,
} from 'store/slices/user/action';
import {vh, vw} from 'themes/metrics';

const ExtraCharges = () => {
  const dispatch = useTypedDispatch();
  const [extraCharges, setExtraCharges] = React.useState([]);
  const {userId, myPlans, subscriptions} = useTypedSelector(
    state => state.userReducer,
  );

  useEffect(() => {
    dispatch(
      getExtraChargesAction({
        subscriptionTableId: subscriptions?.[0]?.subscriptionTableId,
      }),
    )
      .unwrap()
      .then((res: any) => {
        setExtraCharges(res);
      });
  }, []);

  const addExtraCharges = () => {
    let payload = {
      subscriptionTableId: subscriptions?.[0]?.subscriptionTableId,
      addons: [
        {
          extraCharge: 2,
          description: 'Reason',
          addonName: 'Reason',
        },
      ],
    };

    dispatch(addExtraChargesAction(payload))
      .unwrap()
      .then((res: any) => {
        console.log(res);
      });
  };

  const renderRow = (reason: string, amount: string) => {
    return (
      <Row {...styles.row} paddingLeft={vw(5)}>
        <Row width={'50%'}>
          <H8 color={'#3D3D3D'}>{reason}</H8>
        </Row>
        <Row width={'50%'}>
          <H8 color="#3D3D3D">{amount}</H8>
        </Row>
      </Row>
    );
  };

  return (
    <SafeAreaView style={styles.main}>
      <GeneralHeader label="Plan Information" />

      <H6 color={'#5166E9'} bold marginBottom={vw(10)} marginTop={vw(50)}>
        Extra Charges
      </H6>
      <Column>
        <Row
          backgroundColor={'rgba(81, 102, 233, 1)'}
          paddingLeft={vw(5)}
          height={vh(30)}
          marginTop={vh(10)}
          borderTopLeftRadius={vw(5)}
          borderTopRightRadius={vw(5)}
          alignItems={'center'}>
          <Row width={'50%'}>
            <H8 medium color={'#fff'}>
              {'Reason'}
            </H8>
          </Row>
          <Row width={'50%'}>
            <H8 medium color={'#fff'}>
              {'Support Subscription Amount'}
            </H8>
          </Row>
        </Row>

        {extraCharges?.map((item: any, index: number) => {
          return (
            <Column key={index} style={styles.row}>
              {renderRow(item.name, item.amount)}
            </Column>
          );
        })}
      </Column>
      <H6 marginTop={vh(20)} marginBottom={vw(10)}>
        Reason of Extra payment
      </H6>
      <H9>{extraCharges?.[0]?.description}</H9>

      <Column marginTop={vh(350)} alignItems="center" gap={vh(30)}>
        <BaseButton
          width={vw(250)}
          height={vw(43)}
          title={'Pay Extra charges'}
          onPress={() => {
            addExtraCharges();
          }}
        />
        <Touchable>
          <H8 color="#5166E9" semibold>
            Cancel Plan
          </H8>
        </Touchable>
      </Column>
    </SafeAreaView>
  );
};

export default ExtraCharges;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: vw(23),
  },
  row: {
    height: vh(30),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.16)',
  },
});
