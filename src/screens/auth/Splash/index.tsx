import {useNavigation} from '@react-navigation/native';
import {GIFS} from 'assets';
import {Column, Image} from 'primitives';
import React, {useEffect} from 'react';
import {SCREEN_NAMES} from 'router/ScreenNames';
import {useTypedDispatch, useTypedSelector} from 'store';
import {getUserAction} from 'store/slices/user/action';
import {REGISTER_FLAG} from 'utils/enum';
import NotificationHelper from 'utils/notificationHelper';

const Splash = () => {
  const navigator = useNavigation<any>();
  const {token, showTutorial} = useTypedSelector(store => store.authReducer);
  const {userId} = useTypedSelector(store => store.userReducer);
  const dispatch = useTypedDispatch();
  useEffect(() => {
    // navigator.replace(SCREEN_NAMES.Dashboard);
    // navigator.replace(SCREEN_NAMES.AuthStack, {
    //   screen: SCREEN_NAMES.Login,
    //   // params: {policyProofId: res?.policies[0]?.policyProofId},
    // });

    setTimeout(() => {
      if (!!token) {
        if (!!userId) {
          dispatch(
            getUserAction({
              params: {
                userId: userId,
              },
              success: res => {
                console.log(res);
                // navigator.replace(SCREEN_NAMES.Dashboard);

                if (res.registerFlag === null) {
                  navigator.replace(SCREEN_NAMES.AuthStack, {
                    screen: SCREEN_NAMES.Login,
                  });
                } else if (
                  res.registerFlag === REGISTER_FLAG.POLICY_PROOF_PAGE
                ) {
                  navigator.replace(SCREEN_NAMES.AuthStack, {
                    screen: SCREEN_NAMES.UserDetailsOne,
                  });
                } else if (
                  res.registerFlag === REGISTER_FLAG.CTC_DETAILS_PAGE
                ) {
                  navigator.replace(SCREEN_NAMES.AuthStack, {
                    screen: SCREEN_NAMES.UserDetailsTwo,
                    params: {policyProofId: res?.policies[0]?.policyProofId},
                  });
                } else if (
                  res.registerFlag === REGISTER_FLAG.EPF_DETAILS_PAGE
                ) {
                  navigator.replace(SCREEN_NAMES.AuthStack, {
                    screen: SCREEN_NAMES.EpfDetails,
                    params: {ctcId: res?.policies[0]?.ctcDetails?.ctcId},
                  });
                } else if (res.registerFlag === REGISTER_FLAG.DOCUMENTS_PAGE) {
                  navigator.replace(SCREEN_NAMES.AuthStack, {
                    screen: SCREEN_NAMES.DocumentDetail,
                    params: {policyProofId: res?.policies[0]?.policyProofId},
                  });
                } else if (res.registerFlag === REGISTER_FLAG.DATA_SAVED) {
                  navigator.replace(SCREEN_NAMES.Dashboard);
                }
              },
              failure: error => {
                console.log('===>>.', error);
                navigator.replace(SCREEN_NAMES.AuthStack, {
                  screen: SCREEN_NAMES.Login,
                });
              },
            }),
          );
        } else {
          navigator.replace(SCREEN_NAMES.AuthStack, {
            screen: SCREEN_NAMES.Login,
          });
        }
      } else if (showTutorial) {
        navigator.replace(SCREEN_NAMES.AuthStack);
      } else {
        navigator.replace(SCREEN_NAMES.AuthStack, {
          screen: SCREEN_NAMES.Login,
        });
      }
    }, 1300);
  }, []);
  return (
    <Column
      {...{
        flex: 1,
        backgroundColor: '#423F40',
      }}>
      <Image
        source={GIFS.splash}
        style={{backgroundColor: '#423F40', flex: 1}}
      />
    </Column>
  );
};

export default Splash;
