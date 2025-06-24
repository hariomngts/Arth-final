import { useEffect, useRef } from 'react';
import { EmitterSubscription } from 'react-native';
import {
  endConnection,
  flushFailedPurchasesCachedAsPendingAndroid,
  initConnection,
  ProductPurchase,
  PurchaseError,
  purchaseErrorListener,
  purchaseUpdatedListener,
  SubscriptionPurchase,
} from 'react-native-iap';
import { isIOS } from 'themes/metrics';

function useSubscription({ isLoggedIn, requestSubscription }: any) {
  let purchaseUpdateSubscription = useRef<EmitterSubscription>(null).current;
  let purchaseErrorSubscription = useRef<EmitterSubscription>(null).current;

  const init = async () => {
    try {
      await initConnection();
      if (!isIOS) {
        await flushFailedPurchasesCachedAsPendingAndroid();
      }
      purchaseUpdateSubscription = purchaseUpdatedListener(
        (purchase: SubscriptionPurchase | ProductPurchase) => {
          console.log('purchaseUpdatedListener', purchase);
          const receipt = purchase.transactionReceipt;
          if (receipt) {
            requestSubscription({ purchase });
          }
        },
      );

      purchaseErrorSubscription = purchaseErrorListener(
        (error: PurchaseError) => {
          console.log('purchaseErrorListener', error);
        },
      );
    } catch (error) {
      console.log('error', error);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      init();
    }

    return () => {
      if (purchaseUpdateSubscription) {
        purchaseUpdateSubscription.remove();
      }
      if (purchaseErrorSubscription) {
        purchaseErrorSubscription.remove();
      }
      endConnection();
    };
  }, [isLoggedIn]);
}

export { useSubscription };
