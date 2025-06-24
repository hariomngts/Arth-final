import {IMAGES} from 'assets';
//@ts-ignore
import RazorpayCheckout from 'react-native-razorpay';
import {useTypedDispatch} from 'store';
import Color from 'themes/colors';

interface Props {
  subscription_id: string;
  amount: string;
  profile: {
    name: string;
    email: string;
    contact: string;
  };
  success: (res: any) => void;
  failure: (err: any) => void;
}
export const initiatePayment = ({
  subscription_id,
  amount,
  profile,
  success,
  failure,
}: Props) => {
  console.log('amount', amount);
  var options = {
    description: 'Credits towards consultation',
    image: IMAGES.aarthLogo,
    currency: 'INR',
    key: 'rzp_test_R6gThYmMd8J5t5',
    amount: amount,
    name: 'Arth',
    subscription_id: subscription_id,
    // order_id: order_id, //Replace this with an order_id created using Orders API.
    prefill: profile,
    theme: {color: '#3958EA'},
  };

  console.log('payment', options);

  RazorpayCheckout.open(options)
    .then((data: any) => {
      // handle success
      console.log(data);
      success(data);
      console.log(`Success: ${data.razorpay_payment_id}`);
    })
    .catch((error: any) => {
      // handle failure
      console.log(error);
      failure(error);
      console.log(`Error: ${error.code} | ${error.description}`);
    });
};
